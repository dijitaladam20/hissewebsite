"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Stock } from "@/lib/data";
import { TrendingDown, TrendingUp } from "lucide-react";

const REFRESH_MS = 5_000;

function TickerItem({
  symbol,
  price,
  change,
}: {
  symbol: string;
  price: string;
  change: number;
}) {
  const positive = change >= 0;
  return (
    <Link
      href={`/hisse/${symbol}`}
      className="flex items-center gap-2.5 whitespace-nowrap px-6 transition-opacity hover:opacity-70"
    >
      <span className="text-sm font-semibold text-white">{symbol}</span>
      <span className="text-sm text-white/50">₺{price}</span>
      <span
        className={`flex items-center gap-1 text-sm font-medium ${
          positive ? "text-accent" : "text-danger"
        }`}
      >
        {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {positive ? "+" : ""}
        {change.toFixed(1).replace(".", ",")}%
      </span>
    </Link>
  );
}

export default function Ticker({ stocks }: { stocks: Stock[] }) {
  const [data, setData] = useState(stocks);

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const res = await fetch(`/api/quotes?limit=${stocks.length}`);
        if (!res.ok) return;
        const json: { stocks: Stock[] } = await res.json();
        setData(json.stocks.slice(0, stocks.length));
      } catch {
        // ağ hatasında mevcut veriyi göstermeye devam et
      }
    }, REFRESH_MS);
    return () => clearInterval(id);
  }, [stocks.length]);

  return (
    <div
      id="piyasalar"
      className="marquee-group relative w-full overflow-hidden border-y border-border-subtle bg-surface/60 py-3"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex" aria-hidden={copy === 1}>
            {data.map((stock) => (
              <TickerItem
                key={`${copy}-${stock.symbol}`}
                symbol={stock.symbol}
                price={stock.price}
                change={stock.change}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
