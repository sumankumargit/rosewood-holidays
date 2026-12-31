import { randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { read, write } from "@/lib/store";

type UserRow = Record<string, unknown> & {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
};

const PROFILE_FIELDS = [
  "name",
  "phone",
  "nationality",
  "city",
  "userType",
  "company",
  "gstin",
  "passportName",
  "passportExpiry",
  "dietary",
  "emergencyContact",
] as const;

type ProfileField = (typeof PROFILE_FIELDS)[number];

function clean(value: unknown, limit = 120): string {
  return typeof value === "string" ? value.trim().slice(0, limit) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const key = scryptSync(password, salt, 32).toString("hex");
  return `${salt}:${key}`;
}

function verifyPassword(password: string, stored: string) {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const candidate = scryptSync(password, salt, 32);
  const expected = Buffer.from(key, "hex");
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

function publicUser(user: UserRow) {
  const { passwordHash: _omit, ...rest } = user;
  void _omit;
  return rest;
}

function sanitizeProfile(raw: Record<string, unknown>): Partial<Record<ProfileField, string>> {
  const out: Partial<Record<ProfileField, string>> = {};
  for (const field of PROFILE_FIELDS) {
    if (field in raw) out[field] = clean(raw[field], field === "gstin" ? 20 : field === "emergencyContact" ? 140 : 100);
  }
  return out;
}

export async function GET(req: Request) {
  const email = new URL(req.url).searchParams.get("email")?.trim().toLowerCase();
  if (!email || !isEmail(email)) return Response.json({ error: "A valid email is required." }, { status: 400 });
  try {
    const users = (await read("users")) as UserRow[];
    const user = users.find((u) => u.email?.toLowerCase() === email);
    if (!user) return Response.json({ error: "Account not found." }, { status: 404 });
    return Response.json({ user: publicUser(user) });
  } catch {
    return Response.json({ error: "Accounts are unavailable on this environment." }, { status: 503 });
  }
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const action = clean(body.action, 20);
  const email = clean(body.email).toLowerCase();

  try {
    const users = (await read("users")) as UserRow[];

    if (action === "login") {
      const password = typeof body.password === "string" ? body.password : "";
      const user = users.find((u) => u.email?.toLowerCase() === email);
      if (!user || !user.passwordHash || !verifyPassword(password, String(user.passwordHash))) {
        return Response.json({ error: "Incorrect email or password." }, { status: 401 });
      }
      if (user.status === "Disabled") {
        return Response.json({ error: "This account has been disabled. Contact our desk." }, { status: 403 });
      }
      return Response.json({ user: publicUser(user) });
    }

    if (action === "register") {
      const name = clean(body.name);
      const password = typeof body.password === "string" ? body.password : "";
      if (!name || !isEmail(email)) return Response.json({ error: "A valid name and email are required." }, { status: 422 });
      if (password.length < 8) return Response.json({ error: "Password must be at least 8 characters." }, { status: 422 });
      if (users.some((u) => u.email?.toLowerCase() === email)) {
        return Response.json({ error: "An account with this email already exists." }, { status: 409 });
      }
      const numbers = users.map((u) => Number(String(u.id).replace(/[^0-9]/g, ""))).filter(Number.isFinite);
      const id = `U-${(numbers.length ? Math.max(...numbers) : 1000) + 1}`;
      const created: UserRow = {
        id,
        email,
        name,
        passwordHash: hashPassword(password),
        phone: clean(body.phone, 30),
        nationality: clean(body.nationality, 60),
        city: "",
        userType: "B2C",
        company: "",
        gstin: "",
        passportName: "",
        passportExpiry: "",
        dietary: "",
        emergencyContact: "",
        createdAt: new Date().toISOString(),
        status: "Active",
      };
      users.push(created);
      await write("users", users);
      return Response.json({ user: publicUser(created) }, { status: 201 });
    }

    if (action === "update") {
      if (!isEmail(email)) return Response.json({ error: "A valid email is required." }, { status: 422 });
      const index = users.findIndex((u) => u.email?.toLowerCase() === email);
      if (index === -1) return Response.json({ error: "Account not found." }, { status: 404 });
      const profile = sanitizeProfile(body);
      if (profile.name !== undefined && !profile.name) {
        return Response.json({ error: "Name cannot be empty." }, { status: 422 });
      }
      if (profile.userType && !["B2C", "B2B"].includes(profile.userType)) profile.userType = "B2C";
      users[index] = { ...users[index], ...profile };
      await write("users", users);
      return Response.json({ user: publicUser(users[index]) });
    }

    return Response.json({ error: "Unknown action." }, { status: 400 });
  } catch {
    return Response.json({ error: "Accounts are unavailable on this environment." }, { status: 503 });
  }
}
