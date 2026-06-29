import { partners } from "@/lib/data";
import FadeUp from "./FadeUp";

export default function LogoBar() {
  return (
    <section className="py-16">
      <FadeUp className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-sm uppercase tracking-widest text-white/35">
          Güvenilen ortaklar
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((name) => (
            <span
              key={name}
              className="text-xl font-bold tracking-tight text-white/25 transition-colors hover:text-white/45"
            >
              {name}
            </span>
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
