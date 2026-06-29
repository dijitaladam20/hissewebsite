"use client";

import { useEffect, useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

const REFRESH_MS = 5_000;

export default function LivePrice({
  symbol,
  initialPrice,
  initialChange,
}: {
  symbol: string;
  initialPrice: number;
  initialChange: number;
}) {
  const [price, setPrice] = useState(initialPrice);
  const [change, setChange] = useState(initialChange);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const res = await fetch(`/api/quotes/${symbol}`);
        if (!res.ok) return;
        const quote: { price: number; change: number } = await res.json();
        setPrice((prev) => {
          if (quote.price !== prev) {
            setFlash(quote.price > prev ? "up" : "down");
          }
          return quote.price;
        });
        setChange(quote.change);
      } catch {
        // ağ hatasında son bilinen fiyat ekranda kalır
      }
    }, REFRESH_MS);
    return () => clearInterval(id);
  }, [symbol]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 700);
    return () => clearTimeout(t);
  }, [flash]);

  const positive = change >= 0;
  const formatted = price.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <div className="sm:text-right">
      <span className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-accent">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
        Canlı
      </span>
      <p
        className={`text-3xl font-bold transition-colors duration-500 ${
          flash === "up"
            ? "text-accent"
            : flash === "down"
              ? "text-danger"
              : "text-white"
        }`}
      >
        ₺{formatted}
      </p>
      <p
        className={`mt-1 inline-flex items-center gap-1.5 font-medium ${
          positive ? "text-accent" : "text-danger"
        }`}
      >
        {positive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {positive ? "+" : ""}
        {change.toFixed(2).replace(".", ",")}% bugün
      </p>
    </div>
  );
}
