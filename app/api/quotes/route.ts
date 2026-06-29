import { NextResponse } from "next/server";
import { getLiveQuotes } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const limitParam = new URL(req.url).searchParams.get("limit");
  const limit = limitParam ? Number(limitParam) || undefined : undefined;
  const data = await getLiveQuotes(limit);
  return NextResponse.json(data);
}
