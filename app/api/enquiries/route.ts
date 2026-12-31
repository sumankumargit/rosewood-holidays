import { read, write } from "@/lib/store";

type InquiryPayload = Record<string, unknown>;

const SERVICE_KEYS = new Set([
  "hotels",
  "packages",
  "transfers",
  "tours",
  "activities",
  "experiences",
  "cruises",
  "visa",
  "contact",
  "bundler",
]);

const MAX = { name: 80, email: 120, phone: 30, message: 2000, field: 140, details: 24 };

function clean(value: unknown, limit: number): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function cleanDetails(value: unknown): Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const entries = Object.entries(value as Record<string, unknown>)
    .filter(([, v]) => typeof v === "string" || typeof v === "number")
    .slice(0, MAX.details)
    .map(([k, v]) => [k.slice(0, 60), clean(String(v), 320)] as const)
    .filter(([, v]) => v.length > 0);
  return Object.fromEntries(entries);
}

export async function POST(req: Request) {
  let raw: InquiryPayload;
  try {
    raw = (await req.json()) as InquiryPayload;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = clean(raw.name, MAX.name);
  const email = clean(raw.email, MAX.email).toLowerCase();
  const phone = clean(raw.phone, MAX.phone);
  if (!name || !email || !phone) {
    return Response.json({ error: "Name, email and phone are required." }, { status: 400 });
  }
  if (!isEmail(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 422 });
  }

  const rawKey = clean(raw.serviceKey, 30);
  const serviceKey = SERVICE_KEYS.has(rawKey) ? rawKey : "contact";
  const details = cleanDetails(raw.details);
  const service = clean(raw.service, MAX.field) || "General inquiry";
  const destination = clean(raw.destination, MAX.field) || details.destination || details.country || "";
  const travelDate = clean(raw.travelDate, 20) || details.travelDate || details.preferredDate || details.sailingDate || "";

  const record = {
    kind: "Query",
    serviceKey,
    source: clean(raw.source, MAX.field) || "Website inquiry",
    destination,
    service,
    travelDate,
    hotel: service,
    name,
    email,
    phone,
    nationality: clean(raw.nationality, 60) || details.nationality || "",
    adults: 2,
    children: 0,
    childAges: "",
    checkIn: travelDate,
    checkOut: "",
    amount: "",
    payment: "Pending",
    paymentLink: "",
    status: "New",
    lead: "Web",
    request: clean(raw.message, MAX.message) || details.message || "",
    details,
    executive: "",
    remarks: "",
    history: [],
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = (await read("records")) as Record<string, unknown>[];
    const numbers = existing
      .map((r) => Number(String(r.id || "").replace(/[^0-9]/g, "")))
      .filter((n) => Number.isFinite(n));
    const nextNumber = (numbers.length ? Math.max(...numbers) : 1000) + 1;
    const reference = `RWH-${nextNumber}`;
    const next = [{ id: reference, ...record }, ...existing].slice(0, 1000);
    await write("records", next);
    return Response.json({ ok: true, reference }, { status: 201 });
  } catch {
    return Response.json(
      { error: "We could not save your inquiry on this environment. Please reach us at hello@rosewoodholidays.com." },
      { status: 503 }
    );
  }
}
