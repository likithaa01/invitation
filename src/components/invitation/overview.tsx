"use client";

import { useEffect, useState } from "react";
import { COUNTDOWN_TARGET } from "@/lib/schedule";
import { Reveal, SectionHeading } from "./shared";

function diff() {
  const target = new Date(COUNTDOWN_TARGET).getTime();
  const now = Date.now();
  const ms = Math.max(0, target - now);
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export function OverviewSection() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setTime(diff());
    const t = setInterval(() => setTime(diff()), 1000);
    return () => clearInterval(t);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  const points = [
    {
      icon: "🪔",
      title: "60 years of life and blessings",
      text: "Six decades of devotion, resilience and grace, marked by the loving hands of our family.",
    },
    {
      icon: "🏡",
      title: "Family togetherness",
      text: "A lifetime of companionship, shared laughter and the warmth of a family that stays together.",
    },
    {
      icon: "🔥",
      title: "Traditional Vedic ceremonies",
      text: "Rituals performed according to our family's tradition, with the blessings of the deities.",
    },
    {
      icon: "🙏",
      title: "Divine blessings and prayers",
      text: "Seek the grace of the Almighty through prayer, homam, archanam and deeparadhana.",
    },
    {
      icon: "💛",
      title: "Celebration with family and friends",
      text: "Two days of feasting, fellowship and cherished memories shared with those we love.",
    },
  ];

  return (
    <section id="overview" className="px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <SectionHeading
          eyebrow="A celebration of a lifetime"
          title="A Celebration of 60 Beautiful Years"
        />

        <Reveal delay={0.12}>
          <div className="gold-frame card-paper mt-8 rounded-xl px-5 py-6">
            <p className="text-center text-[0.68rem] uppercase tracking-[0.3em] text-gold-deep/80">
              Countdown to the celebrations
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2">
              {units.map((u) => (
                <div
                  key={u.label}
                  className="rounded-lg border border-gold/30 bg-[#f7edd6] py-3 text-center"
                >
                  <div className="font-display text-xl font-bold text-gold-deep sm:text-2xl">
                    {String(u.value).padStart(2, "0")}
                  </div>
                  <div className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-olive/65">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-3 text-center">
              <span className="font-display text-sm font-bold text-olive">
                21 December 2026
              </span>
              <span className="text-gold-deep">–</span>
              <span className="font-display text-sm font-bold text-olive">
                Monday
              </span>
            </div>
            <div className="mt-1 flex items-center justify-center gap-3 text-center">
              <span className="font-display text-sm font-bold text-olive">
                22 December 2026
              </span>
              <span className="text-gold-deep">–</span>
              <span className="font-display text-sm font-bold text-olive">
                Tuesday
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 space-y-5">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={0.1 + i * 0.08}>
              <div className="card-paper flex items-start gap-4 rounded-xl px-4 py-4">
                <span
                  className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-[#f4e8c9] text-xl"
                  aria-hidden="true"
                >
                  {p.icon}
                </span>
                <div>
                  <h3 className="font-display text-[0.95rem] font-bold tracking-wide text-olive">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-[1rem] leading-relaxed text-olive/75">
                    {p.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
