import type { Stock } from "@/lib/data";

function MiniBars({ values, accent }: { values: number[]; accent?: boolean }) {
  return (
    <div className="flex h-16 items-end gap-1.5">
      {values.map((v, i) => (
        <div
          key={i}
          style={{ height: `${v}%` }}
          className={`w-full rounded-sm ${
            accent ? "bg-accent/70" : "bg-white/15"
          }`}
        />
      ))}
    </div>
  );
}

function Sparkline({ points, color }: { points: string; color: string }) {
  return (
    <svg viewBox="0 0 100 32" className="h-8 w-full" preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DashboardPreview({ stocks }: { stocks: Stock[] }) {
  const rows = stocks.slice(0, 5);

  return (
    <div className="relative mx-auto mt-16 max-w-5xl px-4 sm:px-6 [perspective:1600px]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[120%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="rounded-2xl border border-border-subtle bg-card/80 p-4 shadow-[0_0_80px_rgba(0,220,130,0.08)] backdrop-blur-sm sm:p-6 [transform:rotateX(6deg)]">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-danger/60" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <span className="h-3 w-3 rounded-full bg-accent/60" />
          </div>
          <div className="h-7 w-44 rounded-full border border-border-subtle bg-surface" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border-subtle bg-surface p-4">
            <p className="text-xs text-white/40">Net Kâr (Çeyreklik)</p>
            <p className="mt-1 text-xl font-bold text-white">₺4,82 mlr</p>
            <p className="text-xs font-medium text-accent">+%18,4 YoY</p>
            <div className="mt-3">
              <MiniBars values={[35, 48, 42, 60, 55, 74, 90]} accent />
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface p-4">
            <p className="text-xs text-white/40">FAVÖK Marjı</p>
            <p className="mt-1 text-xl font-bold text-white">%24,6</p>
            <p className="text-xs font-medium text-accent">+2,1 puan</p>
            <div className="mt-5">
              <Sparkline
                points="0,26 14,22 28,24 42,16 56,18 70,10 84,12 100,4"
                color="#00dc82"
              />
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface p-4">
            <p className="text-xs text-white/40">Net Borç / FAVÖK</p>
            <p className="mt-1 text-xl font-bold text-white">1,8x</p>
            <p className="text-xs font-medium text-danger">+0,3x</p>
            <div className="mt-5">
              <Sparkline
                points="0,8 14,12 28,10 42,18 56,14 70,22 84,20 100,28"
                color="#ff4d4d"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-border-subtle bg-surface">
          <div className="grid grid-cols-4 gap-2 border-b border-border-subtle px-4 py-2.5 text-xs text-white/40">
            <span>Hisse</span>
            <span className="text-right">Fiyat</span>
            <span className="text-right">Değişim</span>
            <span className="hidden text-right sm:block">Sektör</span>
          </div>
          {rows.map((stock) => (
            <div
              key={stock.symbol}
              className="grid grid-cols-4 items-center gap-2 border-b border-border-subtle px-4 py-2.5 text-sm last:border-0"
            >
              <span className="font-medium text-white">{stock.symbol}</span>
              <span className="text-right text-white/70">₺{stock.price}</span>
              <span
                className={`text-right font-medium ${
                  stock.change >= 0 ? "text-accent" : "text-danger"
                }`}
              >
                {stock.change >= 0 ? "+" : ""}
                {stock.change.toFixed(1).replace(".", ",")}%
              </span>
              <span className="hidden text-right text-white/40 sm:block">
                {stock.sector}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
