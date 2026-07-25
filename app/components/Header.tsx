"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "ГЛАВНАЯ", href: "#hero" },
  { label: "О НАС", href: "#mission" },
  { label: "ПРОДУКТ", href: "#lineup", active: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-x flex items-center justify-between py-6 md:py-8">
        <a
          href="#hero"
          className="font-display text-2xl font-bold tracking-wide text-white md:text-3xl"
        >
          STRYDA
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`eyebrow transition-colors hover:text-lime ${
                link.active ? "text-lime" : "text-white/85"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-9 w-9 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span
            className={`h-[2px] w-6 bg-white transition-transform ${
              open ? "translate-y-[8px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition-opacity ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-white transition-transform ${
              open ? "-translate-y-[8px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-ink/98 backdrop-blur transition-opacity duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`font-display text-3xl font-semibold tracking-wide ${
              link.active ? "text-lime" : "text-white"
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
