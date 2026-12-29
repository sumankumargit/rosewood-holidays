import { isName, read, write } from "@/lib/store";

type Ctx = { params: Promise<{ name: string }> };
// No real auth yet, so the console API only works in development.
const off = () => process.env.NODE_ENV === "production";

export async function GET(_: Request, { params }: Ctx) {
  const { name } = await params;
  if (off() || !isName(name)) return new Response("Not found", { status: 404 });
  return Response.json(await read(name));
}

export async function PUT(req: Request, { params }: Ctx) {
  const { name } = await params;
  if (off() || (name !== "hotels" && name !== "records")) return Response.json({ error: "Read only" }, { status: 403 });
  try {
    const data = await req.json();
    if (!Array.isArray(data)) throw new Error("Invalid data");
    await write(name, data);
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 400 });
  }
}
