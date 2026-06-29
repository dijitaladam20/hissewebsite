"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Loader2, Search } from "lucide-react";
import { popularSymbols, type Stock } from "@/lib/data";
import type { SearchResult } from "@/lib/quotes";
import FadeUp from "./FadeUp";

export default function StockSearch({ stocks }: { stocks: Stock[] }) {
  const [query, setQuery] = useState("");
  const [remote, setRemote] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  // Tüm BIST'te arama: yazma bittikten 350ms sonra API'ye sorulur
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setRemote([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        if (!cancelled && res.ok) {
          setRemote(await res.json());
        }
      } catch {
        // ağ hatasında yerel sonuçlarla devam edilir
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query]);

  // Yerel 20 hisse anında eşleşir, API sonuçları gelince listeye eklenir
  const results = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    if (!q) return [];
    const local: SearchResult[] = stocks
      .filter(
        (s) =>
          s.symbol.toLocaleLowerCase("tr").includes(q) ||
          s.name.toLocaleLowerCase("tr").includes(q)
      )
      .map((s) => ({
        symbol: s.symbol,
        name: s.name,
        price: s.price,
        change: s.change,
      }));
    const seen = new Set(local.map((s) => s.symbol));
    const merged = [...local, ...remote.filter((r) => !seen.has(r.symbol))];
    return merged.slice(0, 8);
  }, [query, stocks, remote]);

  const showEmpty =
    query.trim().length >= 2 && !loading && results.length === 0;

  return (
    <section className="relative pt-6 pb-20 sm:pt-8 sm:pb-24">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/8 blur-[140px]" />
      <FadeUp className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Hangi hisse senedini incelemek istiyorsunuz?
        </h2>
        <p className="mt-4 text-white/60">
          Borsa İstanbul&apos;daki tüm hisselerin verilerine anında erişin.
        </p>

        <div className="relative mt-8">
          <div className="flex items-center gap-3 rounded-2xl border border-border-subtle bg-card px-5 py-4 transition-colors focus-within:border-accent/50">
            <Search size={20} className="shrink-0 text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Hisse kodu veya şirket adı yazın... (örn. THYAO)"
              className="w-full bg-transparent text-white outline-none placeholder:text-white/35"
            />
            {loading && (
              <Loader2
                size={18}
                className="shrink-0 animate-spin text-accent"
              />
            )}
          </div>

          {results.length > 0 && (
            <ul className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-border-subtle bg-card text-left shadow-2xl">
              {results.map((stock) => (
                <li key={stock.symbol}>
                  <Link
                    href={`/hisse/${stock.symbol}`}
                    className="flex w-full items-center justify-between px-5 py-3.5 transition-colors hover:bg-white/5"
                  >
                    <span>
                      <span className="font-semibold text-white">
                        {stock.symbol}
                      </span>
                      <span className="ml-3 text-sm text-white/50">
                        {stock.name}
                      </span>
                    </span>
                    {stock.change !== undefined && (
                      <span
                        className={`text-sm font-medium ${
                          stock.change >= 0 ? "text-accent" : "text-danger"
                        }`}
                      >
                        {stock.change >= 0 ? "+" : ""}
                        {stock.change.toFixed(1).replace(".", ",")}%
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {showEmpty && (
            <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-2xl border border-border-subtle bg-card px-5 py-4 text-sm text-white/50 shadow-2xl">
              &quot;{query}&quot; ile eşleşen hisse bulunamadı.
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-white/40">Popüler:</span>
          {popularSymbols.map((symbol) => (
            <button
              key={symbol}
              onClick={() => setQuery(symbol)}
              className="rounded-full border border-border-subtle px-4 py-1.5 text-sm text-white/70 transition-colors hover:border-accent/50 hover:text-accent"
            >
              {symbol}
            </button>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
