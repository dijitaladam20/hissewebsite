import { NextResponse } from "next/server";
import { getFundamentals } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;
  const fundamentals = await getFundamentals(symbol.toUpperCase());
  if (!fundamentals) {
    return NextResponse.json({ error: "Veri bulunamadı" }, { status: 404 });
  }
  return NextResponse.json(fundamentals);
}
