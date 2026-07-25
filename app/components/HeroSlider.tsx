"use client";

import Image from "next/image";
import { useRef } from "react";
import { SLIDES } from "./Hero";

interface HeroSliderProps {
  active: number;
  setActive: (i: number) => void;
}

export default function HeroSlider({ active, setActive }: HeroSliderProps) {
  const touchStartX = useRef<number | null>(null);

  const go = (i: number) => setActive((i + SLIDES.length) % SLIDES.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      go(active + (delta < 0 ? 1 : -1));
    }
    touchStartX.current = null;
  };

  const activeTheme = SLIDES[active];

  return (
      <div className="relative mx-auto flex flex-col items-center justify-center">
        <div
            className="relative flex h-[380px] w-full max-w-[560px] items-center justify-center sm:h-[480px] md:h-[560px] lg:h-[600px]"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
        >
          {SLIDES.map((s, i) => (
              <div
                  key={s.flavor}
                  className="absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out"
                  style={{
                    opacity: active === i ? 1 : 0,
                    transform: active === i ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
                    pointerEvents: active === i ? "auto" : "none",
                  }}
              >
                <div className="animate-float h-full w-full flex items-center justify-center">
                  <Image
                      src="/images/cans-bright.webp"
                      alt={`Банки STRYDA`}
                      width={1400}
                      height={1600}
                      priority={i === 0}
                      className="h-full w-auto object-contain drop-shadow-[0_40px_70px_rgba(0,0,0,0.85)] transition-all duration-500"
                      style={{
                        filter: `hue-rotate(${s.hue}deg)`,
                      }}
                  />
                </div>
              </div>
          ))}

          <div
              className="pointer-events-none absolute bottom-6 left-4 h-6 w-6 border-b-2 border-l-2 transition-colors duration-500 sm:left-10 sm:h-8 sm:w-8"
              style={{ borderColor: activeTheme.color }}
          />
          <div
              className="pointer-events-none absolute bottom-6 right-4 h-6 w-6 border-b-2 border-r-2 transition-colors duration-500 sm:right-10 sm:h-8 sm:w-8"
              style={{ borderColor: activeTheme.color }}
          />
        </div>

        <div className="mt-2 flex items-center justify-center gap-3">
          {SLIDES.map((s, i) => (
              <button
                  key={s.flavor}
                  type="button"
                  onClick={() => go(i)}
                  className="group flex items-center justify-center p-1"
                  aria-label={`Переключить на ${s.flavor}`}
              >
            <span
                className="block h-2.5 rounded-sm transition-all duration-300"
                style={{
                  width: active === i ? 24 : 10,
                  backgroundColor: active === i ? activeTheme.color : "rgba(255,255,255,0.25)",
                }}
            />
              </button>
          ))}
        </div>
      </div>
  );
}