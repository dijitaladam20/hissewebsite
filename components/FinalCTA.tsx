import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[150px]" />
      <FadeUp className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Başlamaya hazır mısınız?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/60 sm:text-lg">
          Ücretsiz hesabınızı oluşturun, dakikalar içinde ilk analizinizi
          yapın. Kredi kartı gerekmez.
        </p>
        <a
          href="#"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-10 py-4 text-lg font-semibold text-black transition-all hover:bg-accent-dark hover:shadow-[0_0_50px_rgba(0,220,130,0.4)]"
        >
          Hemen kaydolun
          <ArrowRight
            size={20}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </FadeUp>
    </section>
  );
}
