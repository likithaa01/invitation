"use client";

import Image from "next/image";
import { Reveal, SectionHeading, Ornament } from "./shared";

export function FamilySection() {
  return (
    <section id="family" className="px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <SectionHeading
          title="With the Blessings of Elders and Grace of God"
        />

        <Reveal delay={0.12}>
          <p className="mt-6 text-center font-display text-[0.78rem] uppercase leading-relaxed tracking-[0.22em] text-gold-deep">
            Shri Nainamalai Varadharaja Perumal Thunai
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <p className="mt-7 text-center text-[1.05rem] leading-relaxed text-olive/85">
            With the blessings of the Almighty and our beloved elders, we
            cordially invite you to celebrate this auspicious milestone in our
            family&apos;s journey.
          </p>
        </Reveal>

        <Reveal delay={0.34}>
          <div className="mt-6 flex justify-center">
            <Ornament />
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <h3 className="mt-4 text-center text-2xl font-bold text-gold-gradient sm:text-3xl">
            A. Venkataraman &amp; V. Rajeswari
          </h3>
        </Reveal>

        <Reveal delay={0.48}>
          <div className="gold-frame card-paper mt-8 rounded-xl p-3">
            <div className="rounded-lg bg-[#f6ecd4] px-3 py-3 text-center">
              <p className="font-display text-[0.72rem] font-bold uppercase leading-snug tracking-[0.22em] text-gold-deep sm:text-[0.82rem]">
                Shashtiaptha Poorthi Invitation
              </p>
            </div>
            <div className="relative mt-3 overflow-hidden rounded-lg">
              <Image
                src="/photos/rhoopesh-nikhila.jpg"
                alt="Dr. Rhoopesh Venkataraman and CS Shri Nikhila"
                width={853}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-center font-display text-[1.05rem] font-bold tracking-wide text-olive">
              Dr. Rhoopesh Venkataraman
            </p>
            <p className="text-center text-lg italic text-olive/75">
              &amp; CS Shri Nikhila
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
