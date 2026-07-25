"use client";

import { useEffect, useState } from "react";
import HeroSlider from "./HeroSlider";

export const SLIDES = [
  {
    flavor: "ЗЕЛЕНЫЙ",
    color: "#c8f31d",
    hue: 25,
  },
  {
    flavor: "ЖЕЛТЫЙ",
    color: "#f4d61c",
    hue: -30,
  },
  {
    flavor: "ОРАНЖЕВЫЙ",
    color: "#ff5a1f",
    hue: -70,
  },
];

const BADGES = [
  { value: "25 Г", label: "PROTEIN" },
  { value: "", label: "CAFFEINE" },
  { value: "", label: "ELECTRO" },
  { value: "", label: "0 SUGAR" },
];

function BadgeIcon({ index }: { index: number }) {
  const common = "h-6 w-6 md:h-7 md:w-7";
  switch (index) {
    case 0:
      return (
          <svg viewBox="0 0 24 24" fill="none" className={common}>
            <path d="M12 2 4 6v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10V6l-8-4Z" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
      );
    case 1:
      return (
          <svg viewBox="0 0 24 24" fill="none" className={common}>
            <path d="M12 2c2 3-2 4-2 7a3 3 0 1 0 6 0c0-1-.5-1.8-1-2.5 2 .5 4 3 4 6.5a7 7 0 1 1-14 0c0-4.5 3-7.5 7-11Z" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
      );
    case 2:
      return (
          <svg viewBox="0 0 24 24" fill="none" className={common}>
            <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" stroke="#0a0a0a" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
      );
    default:
      return (
          <svg viewBox="0 0 24 24" fill="none" className={common}>
            <rect x="5" y="5" width="14" height="14" rx="2" stroke="#0a0a0a" strokeWidth="1.6" />
            <path d="M4 4 20 20" stroke="#0a0a0a" strokeWidth="1.6" />
          </svg>
      );
  }
}

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const activeTheme = SLIDES[active];

  return (
      <section id="hero" className="relative overflow-hidden bg-ink pt-16 pb-12 md:pt-32 md:pb-16 min-h-screen flex flex-col justify-between">
        <div
            className="pointer-events-none absolute inset-x-[-10%] top-[38%] h-20 -rotate-3 transition-all duration-700 ease-in-out opacity-90 md:top-[44%] md:h-32 lg:h-36"
            style={{
              background: `repeating-linear-gradient(-35deg, ${activeTheme.color} 0px, ${activeTheme.color} 34px, transparent 34px, transparent 58px)`,
            }}
        />

        <div className="container-x relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start md:gap-6">
          <div className="relative z-20 max-w-xl animate-fade-in-up">
            <p className="eyebrow mb-2 text-white/50 tracking-[0.3em] text-xs">НАШ ПРОДУКТ</p>
            <h1 className="font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl">
              Цитрусовый заряд, чистая{" "}
              <span className="transition-colors duration-500" style={{ color: activeTheme.color }}>
              энергия
            </span>
              , драйв.
            </h1>
            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:text-[11px] md:mt-6">
              Это — эффективность в чистом виде
            </p>
          </div>

          <div className="relative z-20 flex justify-start md:justify-end animate-fade-in-up">
            <p
                className="font-display text-3xl font-bold transition-colors duration-500 sm:text-4xl md:text-5xl lg:text-6xl"
                style={{ color: activeTheme.color }}
            >
              $ 4.15
            </p>
          </div>
        </div>

        <div className="container-x relative z-10 mt-2 md:-mt-32 lg:-mt-40">
          <HeroSlider active={active} setActive={setActive} />
        </div>

        <div className="container-x relative z-20 mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end md:gap-6">
          <div className="flex max-w-xs flex-col gap-3">
            <button className="w-full bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:bg-opacity-90">
              Добавить в корзину
            </button>
            <button
                className="w-full border py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-500"
                style={{ borderColor: activeTheme.color }}
            >
              Купить сейчас
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-3 md:ml-auto md:w-full md:max-w-md">
            {BADGES.map((b, i) => (
                <div key={b.label} className="flex flex-col items-center gap-1.5 text-center">
                  <div className="flex h-12 w-full items-center justify-center bg-[#eeeeee] sm:h-16">
                    <BadgeIcon index={i} />
                  </div>
                  <div>
                    {b.value && (
                        <p className="font-display text-[10px] font-bold text-white sm:text-xs">
                          {b.value}
                        </p>
                    )}
                    <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-white/60 sm:text-[10px]">
                      {b.label}
                    </p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}