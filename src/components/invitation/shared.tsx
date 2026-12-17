"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: { opacity: 0, y: 26 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 24"
      className={`h-5 w-56 text-gold ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 12h70M168 12h70"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.7"
      />
      <path
        d="M120 3c5 5 5 13 0 18-5-5-5-13 0-18z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M120 6c-9 2-16 6-22 6 6 2 12 4 18 8M120 6c9 2 16 6 22 6-6 2-12 4-18 8"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.75"
      />
      <circle cx="96" cy="12" r="2.4" fill="currentColor" opacity="0.85" />
      <circle cx="144" cy="12" r="2.4" fill="currentColor" opacity="0.85" />
      <circle cx="82" cy="12" r="1.3" fill="currentColor" opacity="0.6" />
      <circle cx="158" cy="12" r="1.3" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function CornerFlourish({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`pointer-events-none absolute h-14 w-14 text-gold/70 ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 2h30M2 2v30"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M8 8c14 2 22 10 24 24"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.8"
      />
      <path
        d="M14 8c0 8-6 14-14 14 8 0 14-6 14-14z"
        fill="currentColor"
        opacity="0.55"
      />
      <circle cx="22" cy="22" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      {eyebrow ? (
        <Reveal>
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.35em] text-gold-deep/80">
            {eyebrow}
          </p>
        </Reveal>
      ) : null}
      <Reveal delay={0.08}>
        <h2 className="mt-2 text-[1.55rem] leading-tight font-bold text-olive sm:text-3xl">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.16}>
        <div className="mt-3 flex justify-center">
          <Ornament />
        </div>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.22}>
          <p className="mt-2 text-lg italic text-olive/80">{subtitle}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
