"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { ScheduleBlock } from "@/lib/schedule";
import { Ornament, Reveal } from "./shared";

function CeremonyCard({
  name,
  note,
  icon,
  time,
  highlight,
}: {
  name: string;
  note: string;
  icon: string;
  time?: string;
  highlight?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border transition-colors ${
        highlight
          ? "border-gold/70 bg-gradient-to-b from-[#f7e8c0] to-[#efe0bb] shadow-[0_0_26px_-12px_rgba(184,134,11,0.8)]"
          : "border-gold/30 bg-[#f8efdb]"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left"
      >
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-[#f2e4c1] text-base"
          aria-hidden="true"
        >
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-[0.92rem] leading-snug font-bold tracking-wide text-olive">
            {name}
          </span>
          {time ? (
            <span className="mt-0.5 block text-[0.65rem] uppercase tracking-[0.2em] text-gold-deep/85">
              {time}
            </span>
          ) : null}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-gold-deep"
          aria-hidden="true"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <div className="gold-rule mb-3" />
              <p className="text-[1rem] leading-relaxed text-olive/80 italic">
                {note}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function DaySection({
  id,
  title,
  subtitle,
  blocks,
  intro,
}: {
  id: string;
  title: string;
  subtitle: string;
  blocks: ScheduleBlock[];
  intro?: string;
}) {
  return (
    <section id={id} className="px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <Reveal>
          <p className="text-center text-[0.68rem] uppercase tracking-[0.35em] text-gold-deep/80">
            {subtitle}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-2 text-center text-[1.45rem] leading-tight font-bold text-olive sm:text-3xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-3 flex justify-center">
            <Ornament />
          </div>
        </Reveal>
        {intro ? (
          <Reveal delay={0.2}>
            <p className="mt-3 text-center text-[1rem] leading-relaxed text-olive/75 italic">
              {intro}
            </p>
          </Reveal>
        ) : null}

        <div className="relative mt-9">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[15px] w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent sm:left-[17px]"
          />
          <div className="space-y-7">
            {blocks.map((block, bi) => {
              const isMuhurtham = Boolean(block.label);
              return (
                <Reveal key={`${block.time}-${bi}`} delay={0.06 * bi}>
                  <div
                    className={
                      isMuhurtham
                        ? "gold-frame card-paper relative rounded-xl px-3 py-4"
                        : "relative pl-10"
                    }
                  >
                    {!isMuhurtham ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 left-[9px] h-2.5 w-2.5 rounded-full border border-gold bg-[#e7cf8f] sm:left-[11px]"
                        />
                        <p className="font-display text-[0.72rem] font-bold uppercase tracking-[0.25em] text-gold-deep">
                          {block.time}
                        </p>
                      </>
                    ) : (
                      <div className="px-2 text-center">
                        <p className="font-display text-[0.72rem] font-bold uppercase tracking-[0.25em] text-gold-deep">
                          {block.time}
                        </p>
                        <p className="mt-1 font-display text-base font-bold tracking-wide text-olive">
                          {block.label}
                        </p>
                      </div>
                    )}

                    <div
                      className={
                        isMuhurtham ? "mt-4 space-y-3" : "mt-3 space-y-3"
                      }
                    >
                      {block.items.map((item) => (
                        <CeremonyCard
                          key={item.name}
                          name={item.name}
                          note={item.note}
                          icon={item.icon}
                          time={isMuhurtham ? undefined : item.time}
                          highlight={item.highlight}
                        />
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
