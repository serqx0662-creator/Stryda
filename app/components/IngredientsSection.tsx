import Image from "next/image";

const INGREDIENTS = [
  {
    tag: "БЫСТРОЕ УСВОЕНИЕ",
    title: "ИЗОЛЯТ БЕЛКА",
    text: "Быстроусвояемый белок, разработанный для поддержки восстановления мышц.",
    image: "/images/ingredient-protein.jpg",
  },
  {
    tag: "ГИДРАТАЦИЯ",
    title: "КОМПЛЕКС ВИТАМИНА B",
    text: "Ключевые витамины группы B, помогающие превращать питательные вещества в энергию.",
    image: "/images/ingredient-vitaminb.jpg",
  },
  {
    tag: "ВОССТАНОВЛЕНИЕ",
    title: "ЭЛЕКТРОЛИТЫ",
    text: "Сбалансированный комплекс электролитов для гидратации и поддержки мышечной функции.",
    image: "/images/ingredient-electrolytes.jpg",
  },
  {
    tag: "ДЛИТЕЛЬНАЯ ЭНЕРГИЯ",
    title: "ЦИТРУСОВЫЙ ЭКСТРАКТ",
    text: "Получен из настоящих цитрусовых, чтобы дать яркий и чистый вкус.",
    image: "/images/ingredient-citrus.jpg",
  },
];

export default function IngredientsSection() {
  return (
      <section className="bg-ink py-20 md:py-28">
        <div className="container-x">
          <div className="mx-auto mb-14 max-w-2xl text-center md:mb-16">
            <p className="eyebrow mb-4 text-white/40">СОСТАВ</p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[0.95] sm:text-5xl md:text-6xl">
              <span className="text-lime">Создано</span> для стабильного результата.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-xs font-medium uppercase leading-relaxed tracking-[0.1em] text-white/45">
              Каждый компонент подобран для поддержания выносливости, гидратации и
              равномерного высвобождения энергии.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INGREDIENTS.map((item) => (
                <div key={item.title} className="corner-bracket group">
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover grayscale transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                              "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
                        }}
                    />
                  </div>
                  <div className="border border-white/10 border-t-0 p-5">
                    <h3 className="font-display text-lg font-semibold uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-lime/80">
                      {item.tag}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/50">{item.text}</p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
  );
}