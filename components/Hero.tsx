"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[160px]" />
      <div className="pointer-events-none absolute left-1/4 top-40 -z-10 h-[400px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Borsa İstanbul verileri canlı
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Doğru yatırım
          <br />
          <span className="bg-gradient-to-r from-accent to-cyan-400 bg-clip-text text-transparent">
            kararları alın
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mx-auto mt-6 max-w-2xl text-base text-white/60 sm:text-lg"
        >
          Finansal tablolar, oran analizi ve hisse radarı tek platformda.
          Binlerce yatırımcının güvendiği araçlarla şirketleri derinlemesine
          analiz edin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#"
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 font-semibold text-black transition-all hover:bg-accent-dark hover:shadow-[0_0_40px_rgba(0,220,130,0.35)] sm:w-auto"
          >
            Ücretsiz başlayın
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
          <a
            href="#ozellikler"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-border-subtle px-8 py-3.5 font-medium text-white/80 transition-colors hover:border-white/25 hover:text-white sm:w-auto"
          >
            <PlayCircle size={18} />
            Platformu keşfedin
          </a>
        </motion.div>
      </div>
    </section>
  );
}
