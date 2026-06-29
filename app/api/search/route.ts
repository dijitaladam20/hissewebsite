import { NextResponse } from "next/server";
import { searchStocks } from "@/lib/quotes";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) {
    return NextResponse.json([]);
  }
  const results = await searchStocks(q);
  return NextResponse.json(results);
}
