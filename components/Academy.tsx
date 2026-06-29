import { ArrowUpRight, Clock } from "lucide-react";
import { articles } from "@/lib/data";
import FadeUp from "./FadeUp";

export default function Academy() {
  return (
    <section id="akademi" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Akademi
            </h2>
            <p className="mt-3 text-white/60">
              Temel analizi adım adım öğrenin.
            </p>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-1.5 font-semibold text-accent"
          >
            Tüm yazılar
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </FadeUp>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.map((article, i) => (
            <FadeUp key={article.title} delay={i * 0.1}>
              <a
                href="#"
                className="group block h-full overflow-hidden rounded-2xl border border-border-subtle bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40"
              >
                <div
                  className={`h-44 bg-gradient-to-br ${article.gradient} transition-transform duration-500`}
                />
                <div className="p-6">
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    {article.category}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-accent">
                    {article.title}
                  </h3>
                  <span className="mt-4 flex items-center gap-1.5 text-sm text-white/40">
                    <Clock size={14} />
                    {article.readTime}
                  </span>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
