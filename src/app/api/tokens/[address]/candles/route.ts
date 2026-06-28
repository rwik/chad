import { NextResponse } from "next/server";
import { candles } from "@/lib/market";
import { getToken } from "@/lib/token-data";

export const dynamic = "force-dynamic";

/** GET /api/tokens/[address]/candles?count=120 — OHLC series for the chart. */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ address: string }> }
) {
  const { address } = await params;
  const token = getToken(address);
  if (!token) return NextResponse.json({ error: "not found" }, { status: 404 });
  const url = new URL(_req.url);
  const count = Math.min(300, Math.max(20, Number(url.searchParams.get("count") ?? 120)));
  const data = candles(token, count, Date.now());
  return NextResponse.json({ candles: data });
}
