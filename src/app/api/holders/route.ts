import { NextResponse } from "next/server";
import { topHolders } from "@/lib/market";
import { getToken } from "@/lib/token-data";

export const dynamic = "force-dynamic";

/** GET /api/holders?address=...&limit=20 — top holders for a token. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const address = url.searchParams.get("address");
  if (!address) return NextResponse.json({ error: "address required" }, { status: 400 });
  const token = getToken(address);
  if (!token) return NextResponse.json({ error: "not found" }, { status: 404 });
  const limit = Math.min(50, Math.max(10, Number(url.searchParams.get("limit") ?? 20)));
  const holders = topHolders(token, limit);
  return NextResponse.json({ holders });
}
