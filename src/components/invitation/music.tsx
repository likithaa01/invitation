"use client";

import { useEffect, useRef, useState } from "react";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/background.mp3");
    audio.loop = true;
    audio.volume = 0.4;
    audio.preload = "none";
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause background music" : "Play background music"}
      aria-pressed={playing}
      className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-[#f6ecd4]/95 text-xl text-gold-deep shadow-[0_10px_24px_-14px_rgba(120,90,20,0.9)] backdrop-blur transition-transform active:scale-95"
    >
      {playing ? (
        <span className="flex items-end gap-[3px]" aria-hidden="true">
          <span className="block h-3 w-[3px] animate-pulse rounded bg-current" />
          <span
            className="block h-5 w-[3px] animate-pulse rounded bg-current"
            style={{ animationDelay: "0.2s" }}
          />
          <span
            className="block h-4 w-[3px] animate-pulse rounded bg-current"
            style={{ animationDelay: "0.4s" }}
          />
        </span>
      ) : (
        <span aria-hidden="true">♫</span>
      )}
    </button>
  );
}
