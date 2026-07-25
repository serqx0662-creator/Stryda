"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const FLAVORS = [
  {
    n: "01",
    name: "РЕЗКИЙ",
    price: "$4.15",
    accent: "#f4d61c",
    image: "/images/flavor-can-sharp.jpg",
    text: "Чистый цитрусовый вкус, лёгкий и освежающий, с плавным послевкусием. Поддержка энергии без резкости.",
  },
  {
    n: "02",
    name: "ЯРКИЙ",
    price: "$4.15",
    accent: "#c8f31d",
    image: "/images/flavor-can-bright.jpg",
    text: "Насыщенный цитрусовый удар с мощным зарядом энергии и ярким, запоминающимся вкусом.",
  },
  {
    n: "03",
    name: "ПРОБИВНОЙ",
    price: "$4.15",
    accent: "#ff5a1f",
    image: "/images/flavor-can-punchy.jpg",
    text: "Хрустящая, высококислотная цитрусовая нота с чётким, максимально освежающим финишем.",
  },
];

export default function LineupSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const children = Array.from(track.children) as HTMLElement[];
      let closest = 0;
      let min = Infinity;
      children.forEach((child, i) => {
        const d = Math.abs(child.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (d < min) {
          min = d;
          closest = i;
        }
      });
      setActive(closest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
      <section id="lineup" className="bg-paper py-20 text-ink md:py-28">
        <div className="container-x">
          <div className="mb-12 flex flex-col items-center text-center md:mb-16">
            <p className="eyebrow mb-4 text-ink/45">АССОРТИМЕНТ</p>
            <h2 className="font-display text-4xl font-bold uppercase leading-none sm:text-5xl md:text-6xl">
              Изучите весь ассортимент.
            </h2>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink/45">
              Найди вкус, который заряжает именно тебя.
            </p>
          </div>

          <div
              ref={trackRef}
              className="scrollbar-none -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0"
          >
            {FLAVORS.map((f) => (
                <article
                    key={f.name}
                    className="group relative w-[82%] flex-none snap-center overflow-hidden rounded-2xl bg-[#0b0b0b] text-white sm:w-[60%] md:w-auto"
                    style={{
                      boxShadow:
                          "0 1px 0 rgba(255,255,255,0.06) inset, 0 40px 60px -35px rgba(0,0,0,0.7)",
                    }}
                >
                  <div
                      className="h-[3px] w-full"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${f.accent}, transparent)`,
                      }}
                  />

                  <div className="relative p-6">
                    <div className="flex items-start justify-between">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-white/25">
                    {f.n}
                  </span>
                      <span
                          className="rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide text-white/80"
                          style={{ borderColor: "rgba(255,255,255,0.15)" }}
                      >
                    {f.price}
                  </span>
                    </div>

                    <h3
                        className="font-display -mt-1 text-2xl font-bold uppercase leading-none tracking-wide sm:text-3xl"
                        style={{ color: f.accent }}
                    >
                      {f.name}
                    </h3>

                    <div className="relative mx-auto mt-2 flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl">
                      <div
                          className="absolute h-[70%] w-[70%] rounded-full opacity-40 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
                          style={{ backgroundColor: f.accent }}
                      />
                      <div className="relative h-full w-full">
                        <Image
                            src={f.image}
                            alt={`Stryda ${f.name}`}
                            fill
                            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                            sizes="(max-width: 768px) 82vw, 33vw"
                        />
                      </div>
                      <div
                          className="pointer-events-none absolute inset-0 rounded-xl"
                          style={{
                            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
                          }}
                      />
                    </div>

                    <div className="dashed-rule-light my-5 w-full" />

                    <p className="min-h-[64px] text-xs leading-relaxed text-white/50">
                      {f.text}
                    </p>

                    <button
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300"
                        style={{
                          border: `1px solid ${f.accent}`,
                          color: f.accent,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = f.accent;
                          e.currentTarget.style.color = "#0b0b0b";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                          e.currentTarget.style.color = f.accent;
                        }}
                    >
                      Выбрать вкус
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                    </button>
                  </div>
                </article>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
            {FLAVORS.map((f, i) => (
                <button
                    key={f.name}
                    type="button"
                    aria-label={`Показать ${f.name}`}
                    aria-current={active === i}
                    onClick={() => scrollToIndex(i)}
                    className="p-1"
                >
              <span
                  className="block h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: active === i ? 28 : 10,
                    backgroundColor: active === i ? "#c8f31d" : "rgba(10,10,10,0.25)",
                  }}
              />
                </button>
            ))}
          </div>
        </div>
      </section>
  );
}