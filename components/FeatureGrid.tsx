import {
  FileSpreadsheet,
  GraduationCap,
  MonitorPlay,
  PieChart,
  Radar,
  Table2,
  type LucideIcon,
} from "lucide-react";
import { features } from "@/lib/data";
import FadeUp from "./FadeUp";

const icons: Record<string, LucideIcon> = {
  Table2,
  PieChart,
  FileSpreadsheet,
  Radar,
  GraduationCap,
  MonitorPlay,
};

export default function FeatureGrid() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Yenilikçi Temel Analiz Platformu
          </h2>
          <p className="mt-4 text-white/60">
            Yatırım sürecinizin her adımı için tasarlanmış araçlar tek çatı
            altında.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = icons[feature.icon];
            return (
              <FadeUp key={feature.title} delay={(i % 3) * 0.1}>
                <div className="group h-full rounded-2xl border border-border-subtle bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_8px_40px_rgba(0,220,130,0.1)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {feature.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
