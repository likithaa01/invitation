"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Ornament, Reveal } from "./shared";

export function ScrollInviteSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="invitation" className="relative px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <div className="relative">
          {/* rolled scroll */}
          <motion.div
            animate={{
              opacity: open ? 0 : 1,
              scale: open ? 0.9 : 1,
              pointerEvents: open ? "none" : "auto",
            }}
            transition={{ duration: 0.6 }}
            className="relative z-20 mx-auto cursor-pointer"
            onClick={() => setOpen(true)}
            role="button"
            tabIndex={0}
            aria-label="Tap to open the invitation scroll"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(true);
              }
            }}
          >
            <div className="rounded-[10px] bg-gradient-to-b from-[#e8cf94] via-[#c9a44f] to-[#a9801f] p-[3px] shadow-[0_22px_50px_-24px_rgba(90,65,10,0.8)]">
              <div className="relative overflow-hidden rounded-[8px] bg-gradient-to-b from-[#f7ecd0] via-[#f1e0b4] to-[#e3cf99] px-8 py-14 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-70"
                  style={{
                    background:
                      "repeating-linear-gradient(115deg, rgba(184,134,11,0.10) 0 2px, transparent 2px 7px)",
                  }}
                />
                <div className="relative">
                  <p className="font-display text-[0.55rem] leading-tight font-bold uppercase tracking-[0.22em] text-gold-deep/85 sm:text-[0.62rem]">
                    Shashtiaptha Poorthi Invitation
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <span className="h-px w-8 bg-gold/60" />
                    <span className="font-display text-2xl font-bold tracking-widest text-gold-gradient">
                      A.V. · V.R.
                    </span>
                    <span className="h-px w-8 bg-gold/60" />
                  </div>
                </div>
                {/* scroll rods */}
                <div className="absolute inset-x-0 top-0 h-3 rounded-t-[6px] bg-gradient-to-b from-[#8a6512] to-[#c9a44f]" />
                <div className="absolute inset-x-0 bottom-0 h-3 rounded-b-[6px] bg-gradient-to-b from-[#c9a44f] to-[#8a6512]" />
              </div>
            </div>
            <motion.p
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="mt-6 text-center text-[0.68rem] uppercase tracking-[0.35em] text-gold-deep/80"
            >
              Tap to open
            </motion.p>
          </motion.div>

          {/* unrolled parchment */}
          <AnimatePresence>
            {open ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="gold-frame card-paper parchment-texture relative rounded-xl px-6 py-10 text-center sm:px-9">
                  <div className="absolute inset-x-0 top-0 h-2 rounded-t-xl bg-gradient-to-b from-[#b98f2c] to-[#e0c476]" />
                  <div className="absolute inset-x-0 bottom-0 h-2 rounded-b-xl bg-gradient-to-t from-[#b98f2c] to-[#e0c476]" />

                  <Reveal>
                    <p className="font-display text-[0.62rem] uppercase tracking-[0.38em] text-gold-deep/85">
                      Shashtiapthapoorthi Invitation
                    </p>
                  </Reveal>
                  <Reveal delay={0.15}>
                    <h1 className="mt-4 text-2xl leading-tight font-bold text-gold-gradient sm:text-[2rem]">
                      A. Venkataraman
                      <span className="mx-2 font-display text-gold-deep">&amp;</span>
                      V. Rajeswari
                    </h1>
                  </Reveal>
                  <Reveal delay={0.3}>
                    <div className="my-5 flex justify-center">
                      <Ornament />
                    </div>
                  </Reveal>
                  <Reveal delay={0.4}>
                    <p className="font-display text-sm uppercase tracking-[0.3em] text-olive/75">
                      Celebrating
                    </p>
                    <p className="mt-3 font-display text-xl font-bold tracking-wide text-olive sm:text-2xl">
                      21 &amp; 22 December 2026
                    </p>
                    <p className="mt-1 text-lg italic text-olive/70">
                      Monday &amp; Tuesday
                    </p>
                  </Reveal>
                  <Reveal delay={0.55}>
                    <p className="mt-6 border-y border-gold/25 py-4 text-[1.05rem] leading-relaxed text-olive/85 italic">
                      60 Years of Blessings, A Lifetime of Togetherness
                    </p>
                  </Reveal>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
