"use client";

import Image from "next/image";
import { Reveal, SectionHeading } from "./shared";

export function EldersSection() {
  return (
    <section id="elders" className="px-5 py-16">
      <div className="mx-auto w-full max-w-[440px]">
        <SectionHeading
          eyebrow="With the blessings of our elders"
          title="With the Blessings of Our Elders"
        />

        <Reveal delay={0.15}>
          <div className="gold-frame card-paper mt-9 rounded-xl p-3">
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="/photos/elders-photo.jpg"
                alt="Our beloved elders"
                width={959}
                height={1066}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-6 text-center text-[1.05rem] leading-relaxed text-olive/80 italic">
            Their blessings are the foundation upon which this sacred
            celebration rests.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
