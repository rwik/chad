import { NextResponse } from "next/server";
import { liveTokens } from "@/lib/market";

export const dynamic = "force-dynamic";

/** GET /api/tokens — all tokens with live (simulated) prices. */
export async function GET() {
  const tokens = liveTokens();
  return NextResponse.json({ tokens });
}
