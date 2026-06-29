import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import LivePrice from "@/components/LivePrice";
import Navbar from "@/components/Navbar";
import PriceChart from "@/components/PriceChart";
import RatioGrid from "@/components/RatioGrid";
import { stocks } from "@/lib/data";
import { getFundamentals, getStockDetail } from "@/lib/quotes";

export const revalidate = 60;

// Build'de en popüler 20 sayfa hazırlanır; kalanlar ilk ziyarette
// oluşturulup cache'lenir (ISR), böylece build süresi kısa kalır.
export function generateStaticParams() {
  return stocks.slice(0, 20).map((stock) => ({ symbol: stock.symbol }));
}

type Props = { params: Promise<{ symbol: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { symbol } = await params;
  return { title: `${symbol.toUpperCase()} Hisse Analizi | FinAnaliz` };
}

function formatTRY(value?: number) {
  if (value === undefined) return "—";
  return `₺${value.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default async function StockPage({ params }: Props) {
  const { symbol: raw } = await params;
  const symbol = raw.toUpperCase();
  const [detail, fundamentals] = await Promise.all([
    getStockDetail(symbol),
    getFundamentals(symbol),
  ]);
  if (!detail) notFound();

  const statItems = [
    { label: "Önceki Kapanış", value: formatTRY(detail.previousClose) },
    {
      label: "Günlük Aralık",
      value: `${formatTRY(detail.dayLow)} – ${formatTRY(detail.dayHigh)}`,
    },
    {
      label: "52 Haftalık Aralık",
      value: `${formatTRY(detail.yearLow)} – ${formatTRY(detail.yearHigh)}`,
    },
    {
      label: "Hacim",
      value: detail.volume ? detail.volume.toLocaleString("tr-TR") : "—",
    },
    { label: "Sektör", value: detail.sector ?? "—" },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-5xl px-4 pt-28 pb-20 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} />
          Ana sayfaya dön
        </Link>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {detail.symbol}
            </h1>
            <p className="mt-1 text-white/55">{detail.name}</p>
          </div>
          <LivePrice
            symbol={detail.symbol}
            initialPrice={detail.price}
            initialChange={detail.change}
          />
        </div>

        <div className="mt-8 rounded-2xl border border-border-subtle bg-card p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium text-white/70">
              Fiyat Grafiği
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/45">
              Son 6 ay · Günlük
            </span>
          </div>
          <PriceChart closes={detail.closes} />
        </div>

        <h2 className="mt-10 text-lg font-semibold text-white">
          Temel Oranlar
        </h2>
        <RatioGrid symbol={detail.symbol} initial={fundamentals} />

        <h2 className="mt-10 text-lg font-semibold text-white">
          Gün İçi Veriler
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statItems.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border-subtle bg-card p-5"
            >
              <p className="text-xs uppercase tracking-wider text-white/40">
                {stat.label}
              </p>
              <p className="mt-2 font-semibold text-white">{stat.value}</p>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-2xl border border-accent/30 bg-accent/5 p-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-accent/80">
                Detaylı Analiz
              </p>
              <p className="mt-2 text-sm text-white/70">
                Bilanço ve oranlar için üye olun.
              </p>
            </div>
            <a
              href="#"
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-accent-dark"
            >
              Kaydol
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/30">
          Veriler Yahoo Finance üzerinden gecikmeli olarak sağlanır. Oran
          değerlendirmeleri genel eşiklere dayalı basitleştirilmiş etiketlerdir;
          sektöre göre yorum değişir. Yatırım tavsiyesi değildir.
        </p>
      </main>
      <Footer />
    </>
  );
}
