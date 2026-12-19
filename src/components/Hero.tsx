import { copy } from "../content/landing";
import { BuyLink, PriceLine, Seal } from "./ui";

const sealTones = ["blue", "sun"] as const;
const afterTones = ["sky", "blue"] as const;

export function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden px-5 pb-6 pt-6 sm:px-8 sm:pb-8 md:pb-18 md:pt-14">
      <div className="relative mx-auto grid max-w-6xl items-center gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
        <div className="text-center lg:text-left">
          <ul className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {copy.hero.seals.map((seal, index) => (
              <Seal key={seal} tone={sealTones[index] ?? "blue"}>
                {seal}
              </Seal>
            ))}
          </ul>

          <h1 className="mt-4 text-balance text-[2.05rem] font-extrabold leading-[1.02] tracking-tight sm:mt-6 sm:text-5xl sm:leading-[1.05] lg:text-[3.4rem]">
            {copy.hero.headline}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-snug text-muted sm:mt-6 sm:text-xl sm:leading-relaxed lg:mx-0">
            {copy.hero.sub}
          </p>

          <div className="mt-5 flex w-full flex-col items-center gap-4 sm:mt-8 sm:gap-5 lg:items-start">
            <BuyLink pulse>{copy.hero.cta}</BuyLink>
            <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <PriceLine />
              <ul className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {copy.hero.after.map((item, index) => (
                  <Seal key={item} tone={afterTones[index] ?? "sky"}>
                    {item}
                  </Seal>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[36rem] lg:max-w-[34rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] top-[12%] -z-10 h-[68%] rounded-full bg-[radial-gradient(circle,rgba(255,212,0,0.55),rgba(255,212,0,0.2)_46%,transparent_70%)] blur-2xl"
          />
          <picture>
            <source srcSet="/assets/livro-3d.webp" type="image/webp" />
            <img
              src="/assets/livro-3d.png"
              width={900}
              height={1406}
              alt="Mockup 3D do e-book Devocional Family, de Rayssa Pires. A capa mostra Jesus pintando com uma família."
              fetchPriority="high"
              decoding="async"
              className="float mx-auto block h-auto w-full"
            />
          </picture>
        </figure>
      </div>
    </section>
  );
}
