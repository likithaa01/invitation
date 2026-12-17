"use client";

import { Reveal, SectionHeading } from "./shared";
import { VENUE } from "@/lib/schedule";

export function VenueSection() {
  const details = [
    { label: "Dates", value: "21 & 22 December 2026" },
    { label: "Days", value: "Monday & Tuesday" },
    { label: "Breakfast", value: "7:30 AM" },
    { label: "Lunch", value: "1:30 PM" },
    { label: "Main Muhurtham", value: "1:00 PM – 2:00 PM" },
  ];

  return (
    <section id="venue" className="px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <SectionHeading
          eyebrow="Venue"
          title="Join Us for the Celebration"
        />

        <Reveal delay={0.12}>
          <div className="gold-frame card-paper mt-8 rounded-xl px-5 py-7 text-center">
            <svg
              viewBox="0 0 64 64"
              className="mx-auto h-14 w-14 text-gold"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M32 6l6 8H26l6-8z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M20 18h24v8H20zM24 30h16v18H24zM16 52h32"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M28 36h8v12h-8z"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.7"
              />
              <path
                d="M32 2c2 2 2 4 0 6-2-2-2-4 0-6z"
                fill="currentColor"
                opacity="0.65"
              />
            </svg>

            <h3 className="mt-4 font-display text-lg leading-snug font-bold text-olive sm:text-xl">
              {VENUE.name}
            </h3>
            <div className="mt-3 flex justify-center">
              <div className="gold-rule w-28" />
            </div>
            <address className="mt-3 text-[1.02rem] leading-relaxed text-olive/75 not-italic">
              {VENUE.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-6 grid grid-cols-1 gap-2.5">
            {details.map((d) => (
              <div
                key={d.label}
                className="card-paper flex items-center justify-between rounded-lg px-4 py-2.5"
              >
                <dt className="text-[0.68rem] uppercase tracking-[0.22em] text-gold-deep/85">
                  {d.label}
                </dt>
                <dd className="font-display text-[0.9rem] font-bold text-olive">
                  {d.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.28}>
          <a
            href={VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#d8b45f] to-[#a97c17] px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#3d2f08] shadow-[0_12px_28px_-16px_rgba(120,90,20,0.9)] transition-transform active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
            </svg>
            Open in Google Maps
          </a>
        </Reveal>
      </div>
    </section>
  );
}
