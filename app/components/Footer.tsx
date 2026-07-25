const COLUMNS = [
  {
    title: "НАВИГАЦИЯ",
    links: ["Продукты", "О нас", "Продукт", "Найти магазин"],
  },
  {
    title: "ПРАВОВАЯ ИНФОРМАЦИЯ",
    links: ["Конфиденциальность", "Условия использования"],
  },
  {
    title: "СОЦИАЛЬНЫЕ СЕТИ",
    links: ["Instagram", "YouTube", "X"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-16 md:pt-24">
      <div className="container-x">
        <div className="corner-bracket relative border-t border-white/10 pt-10 pb-10 md:pt-14">
          <h2 className="font-display select-none text-[19vw] font-bold uppercase leading-[0.8] tracking-tight text-transparent sm:text-[14vw] md:text-[10rem]" style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.9)" }}>
            STRYDA
          </h2>

          <div className="mt-10 flex flex-col gap-10 border-t border-white/10 pt-8 md:flex-row md:items-start md:justify-between md:pt-10">
            <p className="text-xs uppercase tracking-[0.15em] text-white/40">
              © 2026 STRYDA. Все права защищены.
            </p>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:flex md:gap-16">
              {COLUMNS.map((col) => (
                <div key={col.title}>
                  <p className="eyebrow mb-4 text-white/40">{col.title}</p>
                  <ul className="flex flex-col gap-2">
                    {col.links.map((link) => (
                      <li key={link}>
                        <a
                          href="#"
                          className="text-xs font-medium uppercase tracking-[0.08em] text-white/70 transition-colors hover:text-lime"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
