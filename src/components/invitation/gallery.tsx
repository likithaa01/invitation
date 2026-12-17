"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { galleryPhotos } from "@/lib/schedule";
import { Reveal, SectionHeading } from "./shared";

export function GallerySection() {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (index === null) return;
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight")
        setIndex((i) => (i === null ? i : (i + 1) % galleryPhotos.length));
      if (e.key === "ArrowLeft")
        setIndex((i) =>
          i === null ? i : (i - 1 + galleryPhotos.length) % galleryPhotos.length,
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  return (
    <section id="gallery" className="py-16">
      <div className="mx-auto w-full max-w-[440px] px-5">
        <SectionHeading
          eyebrow="Family memories"
          title="A Celebration of Togetherness"
        />
      </div>

      <Reveal delay={0.15}>
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {galleryPhotos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(i)}
              className="gold-frame shrink-0 snap-center overflow-hidden rounded-lg p-1.5"
              aria-label={`Open photograph ${i + 1}`}
            >
              <div className="relative h-72 w-56 overflow-hidden rounded-md">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="224px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </button>
          ))}
        </div>
        <p className="mt-1 text-center text-[0.68rem] uppercase tracking-[0.3em] text-olive/50">
          Swipe to browse · tap to enlarge
        </p>
      </Reveal>

      <AnimatePresence>
        {index !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#221c0d]/92 p-5"
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photograph viewer"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative max-h-[86vh] w-full max-w-[420px]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="gold-frame overflow-hidden rounded-lg p-2">
                <div className="relative h-[62vh] w-full">
                  <Image
                    src={galleryPhotos[index].src}
                    alt={galleryPhotos[index].alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIndex(null)}
                className="absolute -top-12 right-0 rounded-full border border-gold/50 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#f0dfae]"
              >
                Close
              </button>

              <button
                type="button"
                aria-label="Previous photograph"
                onClick={() =>
                  setIndex(
                    (i) =>
                      (i === null ? i : (i - 1 + galleryPhotos.length) % galleryPhotos.length),
                  )
                }
                className="absolute top-1/2 -left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-[#2c2412]/80 text-[#f0dfae]"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={() =>
                  setIndex((i) => (i === null ? i : (i + 1) % galleryPhotos.length))
                }
                className="absolute top-1/2 -right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-[#2c2412]/80 text-[#f0dfae]"
              >
                ›
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
