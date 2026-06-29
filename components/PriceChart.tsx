export default function PriceChart({ closes }: { closes: number[] }) {
  if (closes.length < 2) {
    return (
      <p className="py-16 text-center text-sm text-white/40">
        Grafik verisi bulunamadı.
      </p>
    );
  }

  const width = 600;
  const height = 220;
  const pad = 6;
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const range = max - min || 1;

  const points = closes.map((close, i) => {
    const x = (i / (closes.length - 1)) * width;
    const y = pad + (1 - (close - min) / range) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const line = `M${points.join(" L")}`;
  const up = closes[closes.length - 1] >= closes[0];
  const color = up ? "#00dc82" : "#ff4d4d";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="h-52 w-full sm:h-64"
      role="img"
      aria-label="Son 6 aylık fiyat grafiği"
    >
      <defs>
        <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${line} L${width},${height} L0,${height} Z`}
        fill="url(#chart-fill)"
      />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
