import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";

const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || !types[file.type] || file.size > 5_000_000)
    return Response.json({ error: "Use a JPG, PNG or WebP under 5 MB." }, { status: 400 });
  const name = `${randomUUID()}.${types[file.type]}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/uploads/${name}` });
}
