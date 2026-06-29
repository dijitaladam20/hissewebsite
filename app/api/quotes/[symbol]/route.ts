import { NextResponse } from "next/server";
import { getLiveQuote } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ symbol: string }> }
) {
  const { symbol } = await params;
  const quote = await getLiveQuote(symbol.toUpperCase());
  if (!quote) {
    return NextResponse.json({ error: "Hisse bulunamadı" }, { status: 404 });
  }
  return NextResponse.json(quote);
}
