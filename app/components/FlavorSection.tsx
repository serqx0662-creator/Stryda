import Image from "next/image";

const TAGS = ["ЦИТРУС", "ЛАЙМ", "БЕЗ САХАРА"];

const TASTE_PROFILE = [
  { label: "Кислинка", value: 85 },
  { label: "Свежесть", value: 95 },
  { label: "Сладость", value: 20 },
];

export default function FlavorSection() {
  return (
      <section className="bg-ink py-20 md:py-28">
        <div className="container-x grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div className="corner-bracket relative aspect-[4/5] overflow-hidden border border-white/10 bg-black sm:aspect-[16/10] md:aspect-[4/5]">
            <Image
                src="/images/flavor-can-lime.jpg"
                alt="Stryda Bright — банка с лаймом"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          <div className="corner-bracket relative px-1 py-8 sm:px-6 md:py-10">
            <p className="eyebrow mb-4 text-white/40">ВКУСОВЫЕ ОЩУЩЕНИЯ</p>

            <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] sm:text-5xl md:text-6xl">
              Ярко. Резко.
              <br />
              Энергично.
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {TAGS.map((tag) => (
                  <span
                      key={tag}
                      className="rounded-full border border-lime/30 bg-lime/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-lime"
                  >
                {tag}
              </span>
              ))}
            </div>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/50">
              Каждый глоток бьёт точно в цель — чистые цитрусовые нотки и
              освежающее послевкусие. Создан, чтобы заряжать, а не перегружать.
            </p>

            <div className="mt-10 max-w-sm space-y-5 border-t border-white/10 pt-8">
              {TASTE_PROFILE.map((t) => (
                  <div key={t.label}>
                    <div className="mb-2 flex items-baseline justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    {t.label}
                  </span>
                      <span className="font-display text-sm font-bold text-lime">
                    {t.value}%
                  </span>
                    </div>
                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                      <div
                          className="h-full rounded-full bg-lime"
                          style={{ width: `${t.value}%` }}
                      />
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}