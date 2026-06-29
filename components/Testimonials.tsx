import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import FadeUp from "./FadeUp";

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <FadeUp className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Yatırımcılar ne diyor?
          </h2>
        </FadeUp>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <FadeUp key={t.name} delay={i * 0.12}>
              <figure className="h-full rounded-2xl border border-border-subtle bg-card p-7">
                <Quote size={24} className="text-accent/60" />
                <blockquote className="mt-4 leading-relaxed text-white/75">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-cyan-500/30 font-semibold text-white">
                    {t.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">
                      {t.name}
                    </span>
                    <span className="block text-sm text-white/45">
                      {t.title}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
