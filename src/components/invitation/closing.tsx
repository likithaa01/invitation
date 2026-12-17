"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "./shared";

export function ClosingSection() {
  const share = async () => {
    const data = {
      title: "Shashtiaptha Poorthi — A. Venkataraman & V. Rajeswari",
      text: "You are cordially invited to the Shashtiaptha Poorthi of A. Venkataraman & V. Rajeswari on 21 & 22 December 2026 (Monday & Tuesday) at S.V. Venkatachalam Chettiar Thirumana Mandapam, Nainamalai Adivaram, Minnampalli, Namakkal District, Tamil Nadu.",
      url:
        typeof window !== "undefined" ? window.location.href : "https://example.com",
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(`${data.text}\n${data.url}`);
    } catch {
      // share dismissed or clipboard unavailable
    }
  };

  return (
    <section
      id="closing"
      className="relative overflow-hidden px-5 py-20"
      style={{
        background:
          "radial-gradient(circle at 50% 20%, rgba(226,193,121,0.35), transparent 55%), linear-gradient(180deg, #fbf5e6, #f3e8ce)",
      }}
    >
      <img
        src="/decor/fountain.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-40 w-full max-w-3xl object-cover opacity-15 mix-blend-multiply"
      />
      <img
        src="/decor/leaf-left.webp"
        alt=""
        aria-hidden="true"
        className="drop-float pointer-events-none absolute -left-6 top-24 w-24 opacity-60"
      />
      <img
        src="/decor/leaf-right.webp"
        alt=""
        aria-hidden="true"
        className="drop-float pointer-events-none absolute -right-6 top-40 w-24 opacity-60"
        style={{ animationDelay: "1.6s" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[440px]">
        <Reveal>
          <div className="gold-frame card-paper rounded-xl px-6 py-9 text-center">
            <div className="pt-1">
              <p className="font-display text-base font-bold uppercase tracking-[0.25em] text-gold-deep sm:text-lg">
                Warm Regards
              </p>

              <div className="gold-frame mt-5 rounded-t-full rounded-b-lg p-2">
                <div className="relative h-64 w-full overflow-hidden rounded-t-full rounded-b-md">
                  <Image
                    src="/photos/rhoopesh-nikhila.jpg"
                    alt="Dr. Rhoopesh Venkataraman and CS Shri Nikhila"
                    fill
                    sizes="90vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="mt-5 font-display text-lg font-bold leading-snug tracking-wide text-olive">
                Dr. Rhoopesh Venkataraman
              </p>
              <p className="text-lg italic text-olive/75">and</p>
              <p className="font-display text-lg font-bold leading-snug tracking-wide text-olive">
                CS Shri Nikhila
              </p>

              <p className="mt-4 font-display text-[0.95rem] font-bold tracking-[0.18em] text-olive">
                21 &amp; 22 DECEMBER 2026
              </p>
              <p className="mt-2 text-[0.95rem] leading-snug font-semibold tracking-wide text-gold-deep">
                S.V. Venkatachalam Chettiar
                <br />
                Thirumana Mandapam
              </p>
            </div>

            <motion.button
              type="button"
              onClick={share}
              whileTap={{ scale: 0.97 }}
              className="mt-7 w-full rounded-full bg-gradient-to-b from-[#d8b45f] to-[#a97c17] px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#3d2f08] shadow-[0_12px_28px_-16px_rgba(120,90,20,0.9)]"
            >
              Share Invitation
            </motion.button>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-[0.7rem] uppercase tracking-[0.35em] text-olive/45">
            With the blessings of our elders &amp; the grace of God
          </p>
        </Reveal>
      </div>
    </section>
  );
}
