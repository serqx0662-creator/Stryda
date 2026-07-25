"use client";

const STATS = [
  { value: "25г", label: "БЕЛОК", note: "Поддерживает мышцы", active: 3 },
  { value: "130 ккал", label: "ПРИРОДНАЯ ЭНЕРГИЯ", note: "Без спадов", active: 6 },
  { value: "80 мг", label: "ПРИРОДНЫЙ КОФЕИН", note: "Сфокусированная энергия", active: 4 },
  { value: "0г", label: "САХАР", note: "Ноль сахара", active: 3 },
  { value: "180 мг", label: "НАТРИЙ", note: "Контроль электролитов", active: 6 },
  { value: "320мг", label: "ЭЛЕКТРОЛИТЫ", note: "Баланс гидратации", active: 4 },
];

export default function StatsSection() {
  return (
      <section className="bg-[#0a0a0a] py-20 text-white md:py-28">
        <div className="container-x  px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[340px_1fr] lg:items-start lg:gap-50">

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                СОСТАВ
              </p>
              <h2 className="font-display text-3xl font-black uppercase leading-[0.92] tracking-tight sm:text-4xl md:text-5xl">
                <span className="text-[#c8f31d]">Честная этикетка,</span>{" "}
                <span>полная прозрачность.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {STATS.map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="font-display text-4xl font-black tracking-tight text-[#c8f31d] sm:text-5xl">
                  {s.value}
                </span>

                    <div className="my-3.5 flex w-full max-w-[180px] gap-1.5">
                      {Array.from({ length: 8 }).map((_, i) => (
                          <span
                              key={i}
                              className={`h-[4px] flex-1 rounded-[1px] transition-colors ${
                                  i < s.active ? "bg-[#c8f31d]" : "bg-[#282828]"
                              }`}
                          />
                      ))}
                    </div>

                    <p className="text-xs font-black uppercase tracking-[0.18em] text-white">
                      {s.label}
                    </p>

                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-500">
                      {s.note}
                    </p>
                  </div>
              ))}
            </div>

          </div>
        </div>
      </section>
  );
}