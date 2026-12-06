import { NextResponse } from "next/server";
import { listSlots, MarketplaceError } from "@/server/marketplace/service";
import { slotQuery } from "@/server/marketplace/params";
import { allow, clientIp } from "@/server/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!allow(`slots:${clientIp(req.headers)}`, 60, 60_000)) return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429, headers: { "Retry-After": "30" } });
  const { id } = await ctx.params;
  const url = new URL(req.url);
  const q = slotQuery.safeParse({ date: url.searchParams.get("date"), duration: url.searchParams.get("duration") });
  if (!q.success) return NextResponse.json({ error: "Choose a date and a length." }, { status: 422 });
  try {
    const r = await listSlots(id, { date: q.data.date, durationMinutes: q.data.duration });
    return NextResponse.json(r, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    if (e instanceof MarketplaceError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("[slots]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
