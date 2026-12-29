import { promises as fs } from "fs";
import path from "path";

const files = { hotels: "data/admin/manual-hotels.json", api: "data/admin/api-hotels.json", records: "data/admin/records.json" };
export type Name = keyof typeof files;
export const isName = (n: string): n is Name => n in files;
export const read = async (n: Name) => JSON.parse(await fs.readFile(path.join(process.cwd(), files[n]), "utf8"));
const save = (file: string, data: unknown) => fs.writeFile(path.join(process.cwd(), file), JSON.stringify(data, null, 2) + "\n");

export async function write(n: "hotels" | "records", data: Record<string, unknown>[]) {
  if (n === "hotels") {
    const live = data.filter((h) => h.status === "Published").map((h) => ({
      slug: h.slug, title: h.title, place: h.place || "", length: "Flexible stay", summary: h.summary || "",
      includes: h.includes || [], image: (h.image as string[] | undefined)?.[0] || "",
    }));
    if (!live.length) throw new Error("Keep at least one hotel published.");
    await save("data/hotels.json", live);
  }
  await save(files[n], data);
}
