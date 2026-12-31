import { promises as fs } from "fs";
import path from "path";

const files = {
  hotels: "admin/manual-hotels.json",
  api: "admin/api-hotels.json",
  records: "admin/records.json",
  users: "admin/users.json",
  team: "admin/team.json",
};

export type Name = keyof typeof files;
export const isName = (n: string): n is Name => n in files;

const dataRoot = path.join(process.cwd(), "data");

export const read = async (n: Name) =>
  JSON.parse(await fs.readFile(path.join(dataRoot, files[n]), "utf8"));

const save = (relPath: string, data: unknown) =>
  fs.writeFile(path.join(dataRoot, relPath), JSON.stringify(data, null, 2) + "\n");

export type WritableName = "hotels" | "records" | "users" | "team";

export async function write(n: WritableName, data: Record<string, unknown>[]) {
  if (n === "hotels") {
    const live = data
      .filter((h) => h.status === "Published")
      .map((h) => ({
        slug: h.slug,
        title: h.title,
        place: h.place || "",
        length: "Flexible stay",
        summary: h.summary || "",
        includes: h.includes || [],
        image: (h.image as string[] | undefined)?.[0] || "",
      }));
    if (!live.length) throw new Error("Keep at least one hotel published.");
    await save("hotels.json", live);
  }
  await save(files[n], data);
}
