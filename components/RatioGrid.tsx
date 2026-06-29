"use client";

import { useEffect, useState } from "react";
import type { Fundamentals } from "@/lib/quotes";

const REFRESH_MS = 30_000;

type Tone = "great" | "good" | "mid" | "bad" | "awful";

type Rating = { label: string; tone: Tone };

const toneStyles: Record<Tone, string> = {
  great: "bg-accent/15 text-accent",
  good: "bg-emerald-500/10 text-emerald-400",
  mid: "bg-yellow-500/10 text-yellow-400",
  bad: "bg-orange-500/10 text-orange-400",
  awful: "bg-danger/10 text-danger",
};

// Eşikler genel kabul gören kaba aralıklardır; sağlıklı yorum sektöre
// ve şirketin büyüme hızına göre değişir.
function ratePE(v?: number): Rating | null {
  if (v === undefined) return null;
  if (v < 0) return { label: "Zararda", tone: "awful" };
  if (v < 8) return { label: "Çok İyi", tone: "great" };
  if (v < 15) return { label: "İyi", tone: "good" };
  if (v < 25) return { label: "Orta", tone: "mid" };
  if (v < 40) return { label: "Kötü", tone: "bad" };
  return { label: "Çok Kötü", tone: "awful" };
}

function ratePB(v?: number): Rating | null {
  if (v === undefined) return null;
  if (v < 0) return { label: "Negatif Özkaynak", tone: "awful" };
  if (v < 1) return { label: "Çok İyi", tone: "great" };
  if (v < 2) return { label: "İyi", tone: "good" };
  if (v < 4) return { label: "Orta", tone: "mid" };
  if (v < 8) return { label: "Kötü", tone: "bad" };
  return { label: "Çok Kötü", tone: "awful" };
}

function rateEvEbitda(v?: number): Rating | null {
  if (v === undefined) return null;
  if (v < 0) return { label: "Negatif FAVÖK", tone: "awful" };
  if (v < 5) return { label: "Çok İyi", tone: "great" };
  if (v < 8) return { label: "İyi", tone: "good" };
  if (v < 12) return { label: "Orta", tone: "mid" };
  if (v < 20) return { label: "Kötü", tone: "bad" };
  return { label: "Çok Kötü", tone: "awful" };
}

function rateDividend(v?: number): Rating | null {
  if (v === undefined) return null;
  const pct = v * 100;
  if (pct >= 5) return { label: "Çok İyi", tone: "great" };
  if (pct >= 3) return { label: "İyi", tone: "good" };
  if (pct >= 1) return { label: "Orta", tone: "mid" };
  return { label: "Düşük", tone: "bad" };
}

function rateBeta(v?: number): Rating | null {
  if (v === undefined) return null;
  if (v < 0.8) return { label: "Düşük Oynaklık", tone: "good" };
  if (v <= 1.2) return { label: "Piyasa Paraleli", tone: "mid" };
  return { label: "Yüksek Oynaklık", tone: "bad" };
}

function formatRatio(value?: number, digits = 1) {
  if (value === undefined) return "—";
  return value.toLocaleString("tr-TR", { maximumFractionDigits: digits });
}

function formatMarketCap(value?: number) {
  if (!value) return "—";
  if (value >= 1e12) {
    return `₺${(value / 1e12).toLocaleString("tr-TR", {
      maximumFractionDigits: 2,
    })} trln`;
  }
  return `₺${(value / 1e9).toLocaleString("tr-TR", {
    maximumFractionDigits: 1,
  })} mlr`;
}

function formatTRY(value?: number) {
  if (value === undefined) return "—";
  return `₺${value.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function RatioGrid({
  symbol,
  initial,
}: {
  symbol: string;
  initial: Fundamentals | null;
}) {
  const [data, setData] = useState<Fundamentals | null>(initial);

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const res = await fetch(`/api/fundamentals/${symbol}`);
        if (!res.ok) return;
        setData(await res.json());
      } catch {
        // hata durumunda eldeki değerler gösterilmeye devam eder
      }
    }, REFRESH_MS);
    return () => clearInterval(id);
  }, [symbol]);

  const items: { label: string; value: string; rating: Rating | null }[] = [
    {
      label: "F/K",
      value: formatRatio(data?.trailingPE),
      rating: ratePE(data?.trailingPE),
    },
    {
      label: "PD/DD",
      value: formatRatio(data?.priceToBook),
      rating: ratePB(data?.priceToBook),
    },
    {
      label: "FD/FAVÖK",
      value: formatRatio(data?.enterpriseToEbitda),
      rating: rateEvEbitda(data?.enterpriseToEbitda),
    },
    {
      label: "Temettü Verimi",
      value:
        data?.dividendYield !== undefined
          ? `%${formatRatio(data.dividendYield * 100, 2)}`
          : "—",
      rating: rateDividend(data?.dividendYield),
    },
    {
      label: "Piyasa Değeri",
      value: formatMarketCap(data?.marketCap),
      rating: null,
    },
    {
      label: "Hisse Başı Kâr",
      value: formatTRY(data?.trailingEps),
      rating: null,
    },
    {
      label: "Beta",
      value: formatRatio(data?.beta, 2),
      rating: rateBeta(data?.beta),
    },
  ];

  return (
    <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-border-subtle bg-card p-5"
        >
          <p className="text-xs uppercase tracking-wider text-white/40">
            {item.label}
          </p>
          <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
          {item.rating && (
            <span
              className={`mt-2 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                toneStyles[item.rating.tone]
              }`}
            >
              {item.rating.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
