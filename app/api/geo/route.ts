import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const country =
    request.headers.get("x-vercel-ip-country") ??
    request.headers.get("cf-ipcountry") ??
    null;
  return NextResponse.json(
    { country: country ? country.toUpperCase() : null },
    { headers: { "Cache-Control": "no-store" } }
  );
}
