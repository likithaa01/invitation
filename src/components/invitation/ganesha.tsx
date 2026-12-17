"use client";

import { motion } from "framer-motion";
import { SHLOKA_LINES } from "@/lib/schedule";

function ShlokaLine({ line, start }: { line: string; start: number }) {
  const words = line.split(" ");
  return (
    <p className="text-[1.05rem] leading-relaxed text-olive/90 sm:text-xl">
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="inline-block"
          initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.9,
            delay: start + i * 0.22,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </p>
  );
}

export function GaneshaSection() {
  return (
    <section
      id="ganesha"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, rgba(226,193,121,0.45), transparent 45%), radial-gradient(circle at 50% 85%, rgba(107,122,74,0.18), transparent 55%)",
        }}
      />
      <img
        src="/decor/leaf-left.webp"
        alt=""
        aria-hidden="true"
        className="drop-float pointer-events-none absolute -left-4 top-10 w-24 opacity-70 sm:-left-6 sm:w-32"
      />
      <img
        src="/decor/leaf-right.webp"
        alt=""
        aria-hidden="true"
        className="drop-float pointer-events-none absolute -right-5 top-24 w-20 opacity-70 sm:-right-8 sm:w-28"
        style={{ animationDelay: "1.4s" }}
      />
      <img
        src="/decor/leaf-small.webp"
        alt=""
        aria-hidden="true"
        className="drop-float pointer-events-none absolute -right-2 bottom-16 w-14 opacity-50"
        style={{ animationDelay: "2.6s" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[440px] text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="gold-frame card-paper parchment-texture rounded-xl px-6 py-10 sm:px-10"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 bg-gradient-to-b from-[#f6e3b5] to-[#e3c479] shadow-[0_0_28px_rgba(184,134,11,0.35)]">
            <span className="font-display text-3xl font-bold tracking-[0.1em] text-gold-deep">
              OM
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="font-display text-xl font-bold tracking-wide text-gold-gradient sm:text-2xl"
          >
            Om Shri Ganeshaaya Namaha
          </motion.p>

          <div className="my-6 h-px w-28 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent" />

          <div className="space-y-2">
            {SHLOKA_LINES.map((line, i) => (
              <ShlokaLine key={line} line={line} start={0.9 + i * 2.2} />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 8.2 }}
            className="mt-8 text-[0.7rem] uppercase tracking-[0.4em] text-olive/55"
          >
            Shashtiaptha Poorthi
          </motion.p>
        </motion.div>

        <motion.a
          href="#invitation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 8.6 }}
          className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold-deep/80"
        >
          <span className="inline-block h-px w-8 bg-gold/60" />
          Begin
          <span className="inline-block h-px w-8 bg-gold/60" />
        </motion.a>
      </div>
    </section>
  );
}
