import { ArrowRight, Check, Filter, SlidersHorizontal } from "lucide-react";
import FadeUp from "./FadeUp";

function MockTable() {
  const rows = [
    { label: "Satış Gelirleri", q1: "12,4 mlr", q2: "15,8 mlr", up: true },
    { label: "Brüt Kâr", q1: "4,1 mlr", q2: "5,6 mlr", up: true },
    { label: "FAVÖK", q1: "2,8 mlr", q2: "3,9 mlr", up: true },
    { label: "Net Borç", q1: "6,2 mlr", q2: "7,1 mlr", up: false },
    { label: "Net Kâr", q1: "1,9 mlr", q2: "2,7 mlr", up: true },
  ];
  return (
    <div className="rounded-2xl border border-border-subtle bg-card p-5 shadow-[0_0_60px_rgba(0,220,130,0.06)]">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-semibold text-white">Gelir Tablosu</span>
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">
          2026/Ç1
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 border-b border-border-subtle pb-2 text-xs text-white/40">
        <span>Kalem</span>
        <span className="text-right">Önceki</span>
        <span className="text-right">Güncel</span>
      </div>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-3 items-center gap-2 border-b border-border-subtle py-2.5 text-sm last:border-0"
        >
          <span className="text-white/80">{row.label}</span>
          <span className="text-right text-white/50">₺{row.q1}</span>
          <span
            className={`text-right font-medium ${
              row.up ? "text-accent" : "text-danger"
            }`}
          >
            ₺{row.q2}
          </span>
        </div>
      ))}
    </div>
  );
}

function MockRadar() {
  const filters = [
    { label: "F/K < 10", active: true },
    { label: "PD/DD < 1,5", active: true },
    { label: "Net Kâr Artışı > %20", active: true },
    { label: "Temettü Verimi > %3", active: false },
  ];
  const results = ["THYAO", "EREGL", "TUPRS", "SISE"];
  return (
    <div className="rounded-2xl border border-border-subtle bg-card p-5 shadow-[0_0_60px_rgba(59,130,246,0.06)]">
      <div className="mb-4 flex items-center justify-between">
        <span className="flex items-center gap-2 font-semibold text-white">
          <SlidersHorizontal size={16} className="text-accent" />
          Radar Filtreleri
        </span>
        <Filter size={16} className="text-white/40" />
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <span
            key={f.label}
            className={`rounded-full border px-3 py-1.5 text-xs ${
              f.active
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-border-subtle text-white/40"
            }`}
          >
            {f.label}
          </span>
        ))}
      </div>
      <p className="mt-5 mb-2 text-xs uppercase tracking-wider text-white/35">
        4 sonuç bulundu
      </p>
      {results.map((symbol) => (
        <div
          key={symbol}
          className="flex items-center justify-between border-b border-border-subtle py-2.5 text-sm last:border-0"
        >
          <span className="font-medium text-white">{symbol}</span>
          <span className="flex items-center gap-1.5 text-xs text-accent">
            <Check size={14} />
            Tüm kriterler
          </span>
        </div>
      ))}
    </div>
  );
}

function SectionText({
  eyebrow,
  title,
  description,
  cta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
}) {
  return (
    <div>
      <span className="text-sm font-semibold uppercase tracking-widest text-accent">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-white/60 sm:text-lg">{description}</p>
      <a
        href="#"
        className="group mt-6 inline-flex items-center gap-2 font-semibold text-accent"
      >
        {cta}
        <ArrowRight
          size={18}
          className="transition-transform group-hover:translate-x-1"
        />
      </a>
    </div>
  );
}

export default function FeatureZigzag() {
  return (
    <section id="ozellikler" className="py-20 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeUp>
            <SectionText
              eyebrow="Finansal Tablolar"
              title="Bilançoları saniyeler içinde karşılaştırın"
              description="Çeyreklik ve yıllık tüm finansal tabloları düzenlenmiş, karşılaştırılabilir formatta görün. KAP bildirimlerini beklemeden analize başlayın."
              cta="Tabloları inceleyin"
            />
          </FadeUp>
          <FadeUp delay={0.15}>
            <MockTable />
          </FadeUp>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeUp className="lg:order-1 order-2">
            <MockRadar />
          </FadeUp>
          <FadeUp delay={0.15} className="lg:order-2 order-1">
            <SectionText
              eyebrow="Hisse Radar"
              title="Kriterlerinize uyan hisseleri anında bulun"
              description="Kendi yatırım stratejinize göre filtreler oluşturun; yüzlerce hisse arasından koşullarınızı sağlayanları tek tıkla tarayın, listenizi kaydedin."
              cta="Radarı deneyin"
            />
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
