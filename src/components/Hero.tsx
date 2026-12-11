import { copy } from "../content/landing";
import { BuyLink, PriceLine, Seal } from "./ui";

const sealTones = ["coral", "leaf"] as const;
const afterTones = ["royal", "sun"] as const;

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="drift absolute left-[4%] top-8 size-3 rounded-full bg-coral" />
        <span className="drift absolute right-[6%] top-10 size-4 rounded-full bg-royal" style={{ animationDelay: "0.6s" }} />
        <span className="drift absolute right-[14%] top-28 hidden size-3 rotate-12 bg-sun lg:block" style={{ animationDelay: "1s" }} />
        <span className="drift absolute left-[3%] top-36 size-2 rounded-full bg-tangerine" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <ul className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {copy.hero.seals.map((seal, index) => (
              <Seal key={seal} tone={sealTones[index] ?? "royal"}>
                {seal}
              </Seal>
            ))}
          </ul>

          <h1 className="mt-6 text-balance text-[2.35rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {copy.hero.headline}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl lg:mx-0">
            {copy.hero.sub}
          </p>

          <div className="mt-8 flex flex-col items-center gap-5 lg:items-start">
            <BuyLink>{copy.hero.cta}</BuyLink>
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <PriceLine />
              <ul className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {copy.hero.after.map((item, index) => (
                  <Seal key={item} tone={afterTones[index] ?? "mint"}>
                    {item}
                  </Seal>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-coral/25 via-sun/40 to-royal/25 blur-2xl"
          />
          <img
            src="/images/capa-960.webp"
            srcSet="/images/capa-640.webp 640w, /images/capa-960.webp 960w, /images/capa-1280.webp 1280w"
            sizes="(min-width: 1024px) 420px, 86vw"
            width={960}
            height={1280}
            alt="Capa do e-book Devocional Family, de Rayssa Pires. Ilustração de Jesus pintando com uma família."
            fetchPriority="high"
            decoding="async"
            className="float w-full rounded-[1.8rem] shadow-[0_24px_50px_rgba(28,36,51,0.16)]"
          />
        </figure>
      </div>
    </section>
  );
}
