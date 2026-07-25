import Image from "next/image";

const CANS = {
  sharp: {
    src: "/images/cta-can-sharp.png",
    alt: "Stryda Резкий",
  },
  brightLeft: {
    src: "/images/cta-can-bright-left.png",
    alt: "Stryda Яркий",
  },
  brightRight: {
    src: "/images/cta-can-bright-right.png",
    alt: "Stryda Яркий",
  },
  punchy: {
    src: "/images/cta-can-punchy.png",
    alt: "Stryda Пробивной",
  },
};

export default function CtaBanner() {
  return (
      <section className="relative overflow-hidden bg-[#0a0a0a] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15 md:opacity-20">
          <div
              className="h-48 w-[140%] -rotate-6 sm:h-64 md:h-72"
              style={{
                backgroundImage:
                    "repeating-linear-gradient(115deg, #c8f31d 0px, #c8f31d 24px, transparent 24px, transparent 70px)",
              }}
          />
        </div>

        <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[100px] md:h-[500px] md:w-[500px]"
            style={{ backgroundColor: "#c8f31d" }}
        />

        <div className="container mx-auto max-w-7xl px-4 sm:px-8">
          <div className="relative flex items-center justify-center">

            <div className="hidden z-10 md:flex md:items-end md:gap-2 lg:gap-4 md:-mr-6 lg:-mr-10">
              <div className="relative flex h-64 w-auto items-end lg:h-80">
                <Image
                    src={CANS.sharp.src}
                    alt={CANS.sharp.alt}
                    width={300}
                    height={600}
                    className="h-full w-auto -rotate-[12deg] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]"
                />
              </div>
              <div className="relative -ml-4 flex h-72 w-auto items-end lg:-ml-6 lg:h-96">
                <Image
                    src={CANS.brightLeft.src}
                    alt={CANS.brightLeft.alt}
                    width={300}
                    height={600}
                    className="h-full w-auto rotate-[16deg] object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>

            <div className="relative z-20 my-10 w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-b from-[#141414] to-black px-6 py-12 text-center shadow-[0_0_50px_rgba(200,243,29,0.12)] sm:px-10 md:my-0 md:px-12 md:py-16">


              <div className="absolute -left-6 -top-12 z-30 md:hidden sm:-left-10 sm:-top-16">
                <Image
                    src={CANS.sharp.src}
                    alt={CANS.sharp.alt}
                    width={160}
                    height={320}
                    className="h-28 w-auto -rotate-[18deg] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] sm:h-36"
                />
              </div>

              <div className="absolute -right-6 -top-12 z-30 md:hidden sm:-right-10 sm:-top-16">
                <Image
                    src={CANS.brightLeft.src}
                    alt={CANS.brightLeft.alt}
                    width={160}
                    height={320}
                    className="h-28 w-auto rotate-[18deg] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] sm:h-36"
                />
              </div>

              <div className="absolute -bottom-12 -left-6 z-30 md:hidden sm:-bottom-16 sm:-left-10">
                <Image
                    src={CANS.brightRight.src}
                    alt={CANS.brightRight.alt}
                    width={160}
                    height={320}
                    className="h-28 w-auto -rotate-[18deg] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] sm:h-36"
                />
              </div>

              <div className="absolute -bottom-12 -right-6 z-30 md:hidden sm:-bottom-16 sm:-right-10">
                <Image
                    src={CANS.punchy.src}
                    alt={CANS.punchy.alt}
                    width={160}
                    height={320}
                    className="h-28 w-auto rotate-[18deg] object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] sm:h-36"
                />
              </div>

              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.25em] text-neutral-400">
                STRYDA LINEUP
              </p>
              <h2 className="font-display text-3xl font-black uppercase leading-[0.95] text-white sm:text-4xl md:text-5xl">
                Сильнее <br />
                <span className="text-[#c8f31d]">начинается здесь.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xs text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                Три вкуса. Один заряд энергии без спадов.
              </p>
              <a
                  href="#lineup"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8f31d] px-8 py-4 text-xs font-black uppercase tracking-[0.2em] text-black transition-transform duration-300 hover:scale-[1.04]"
              >
                Смотреть вкусы
                <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                >
                →
              </span>
              </a>
            </div>

            <div className="hidden z-10 md:flex md:items-end md:gap-2 lg:gap-4 md:-ml-6 lg:-ml-10">
              <div className="relative flex h-72 w-auto items-end lg:h-96">
                <Image
                    src={CANS.brightRight.src}
                    alt={CANS.brightRight.alt}
                    width={300}
                    height={600}
                    className="h-full w-auto -rotate-[16deg] object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.8)]"
                />
              </div>
              <div className="relative -ml-4 flex h-64 w-auto items-end lg:-ml-6 lg:h-80">
                <Image
                    src={CANS.punchy.src}
                    alt={CANS.punchy.alt}
                    width={300}
                    height={600}
                    className="h-full w-auto rotate-[8deg] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>

          </div>
        </div>
      </section>
  );
}