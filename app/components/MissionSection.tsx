import Image from "next/image";

const ITEMS = [
    {
        n: "01",
        title: "БЫСТРОУСВАИВАЕМЫЙ БЕЛОК",
        text: "Восстановление и рост мышц",
    },
    {
        n: "02",
        title: "ЭЛЕКТРОЛИТНЫЙ КОМПЛЕКС",
        text: "Гидратация, которая держится долго",
    },
    {
        n: "03",
        title: "ПРИРОДНАЯ ЭНЕРГИЯ",
        text: "Без резких спадов",
    },
    {
        n: "04",
        title: "НОЛЬ САХАРА",
        text: "Чистая функциональность, чистая эффективность",
    },
];

export default function MissionSection() {
    return (
        <section id="mission" className="bg-paper py-20 text-ink md:py-28">
            <div className="container-x">
                <div className="mb-14 text-center md:mb-20">
                    <p className="eyebrow mb-4 text-ink/45">НАША МИССИЯ</p>
                    <h2 className="font-display text-4xl font-bold uppercase leading-none sm:text-5xl md:text-6xl">
                        Важно то, что внутри.
                    </h2>
                </div>

                <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-3 md:gap-6">
                    <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:flex md:flex-col md:gap-16">
                        <FeatureBlock {...ITEMS[0]} />
                        <div className="md:ml-10 lg:ml-16">
                            <FeatureBlock {...ITEMS[1]} />
                        </div>
                    </div>

                    <div className="order-first flex justify-center md:order-none">
                        <div className="relative h-[360px] w-[260px] sm:h-[420px] sm:w-[300px] md:h-[480px] md:w-[340px]">
                            <Image
                                src="/images/stryda-cans-duo.png"
                                alt="Банки Stryda Bright"
                                fill
                                className="object-contain drop-shadow-[0_45px_55px_rgba(0,0,0,0.22)]"
                                sizes="(max-width: 768px) 280px, 340px"
                                priority
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:flex md:flex-col md:items-end md:gap-16">
                        <FeatureBlock {...ITEMS[2]} align="right" />
                        <div className="md:mr-10 lg:mr-16">
                            <FeatureBlock {...ITEMS[3]} align="right" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeatureBlock({
                          n,
                          title,
                          text,
                          align = "left",
                      }: {
    n: string;
    title: string;
    text: string;
    align?: "left" | "right";
}) {
    const isRight = align === "right";
    return (
        <div className={isRight ? "text-left md:text-right" : "text-left"}>
      <span className="font-display block text-4xl font-bold text-[#c8f31d] sm:text-5xl">
        {n}
      </span>
            <h3 className="font-display mt-3 text-base font-bold uppercase tracking-wide sm:text-lg">
                {title}
            </h3>
            <div
                className={`mt-2 h-px w-full max-w-[220px] bg-ink/15 ${
                    isRight ? "md:ml-auto" : ""
                }`}
            />
            <p className="mt-2 text-sm text-ink/55">{text}</p>
        </div>
    );
}