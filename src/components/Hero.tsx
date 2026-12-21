import { useEffect, useRef, type CSSProperties } from "react";
import { copy } from "../content/landing";
import { BuyLink, PriceLine, Seal } from "./ui";
import { Marquee } from "./Marquee";
import { IconCheck } from "./Icons";

const sealTones = ["sun", "white"] as const;
const rainColumns = [3, 12, 22, 31, 41, 50, 60, 70, 79, 88, 96];

/** Páginas reais do devocional, em leque atrás do livro (só no desktop). Posições em % do próprio elemento. */
const fanPages = [
  { src: "/images/dev-001.webp", rotate: -16, x: -34, y: 4 },
  { src: "/images/dev-002.webp", rotate: 14, x: 34, y: 2 },
  { src: "/images/dev-003.webp", rotate: -3, x: 0, y: -10 },
] as const;

/**
 * Layout mobile igual ao da referência: capa do livro primeiro, depois título, texto e compra,
 * tudo dentro de uma tela. No desktop, o livro fica à direita com o leque de páginas.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);

  /** Inclina o leque com o mouse, só com movimento permitido. */
  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    const onMove = (event: PointerEvent) => {
      el.style.setProperty("--mx", (event.clientX / window.innerWidth).toFixed(4));
      el.style.setProperty("--my", (event.clientY / window.innerHeight).toFixed(4));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      id="topo"
      ref={ref}
      aria-labelledby="hero-titulo"
      className="hero-bg relative isolate overflow-hidden pb-14 text-white md:pb-28"
    >
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="rain" aria-hidden="true">
        {rainColumns.map((left, index) => (
          <span
            key={left}
            style={
              {
                left: `${left}%`,
                "--dur": `${16 + (index % 6) * 2.5}s`,
                "--delay": `${-index * 1.4}s`,
              } as CSSProperties
            }
          >
            {copy.rain[index % copy.rain.length]}
          </span>
        ))}
      </div>
      <div className="grid-bg" aria-hidden="true" />
      <div className="spot" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-2 px-5 pt-6 sm:gap-5 sm:px-8 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <figure className="stage order-1 mx-auto w-full max-w-[30rem] lg:order-2 lg:aspect-[5/6]">
          <div className="tilt relative lg:absolute lg:inset-0">
            <div
              aria-hidden="true"
              className="halo pointer-events-none absolute top-1/2 left-1/2 hidden size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,212,0,0.45),rgba(255,212,0,0.12)_50%,transparent_70%)] lg:block"
            />
            {fanPages.map((page) => (
              <img
                key={page.src}
                src={page.src}
                alt=""
                aria-hidden="true"
                width={497}
                height={662}
                loading="lazy"
                decoding="async"
                className="absolute top-1/2 left-1/2 hidden w-[44%] rounded-2xl shadow-[0_24px_50px_-16px_rgba(5,20,60,0.6)] lg:block"
                style={{
                  transform: `translate(calc(-50% + ${page.x}%), calc(-50% + ${page.y}%)) rotate(${page.rotate}deg)`,
                }}
              />
            ))}
            <picture className="relative z-10 mx-auto block w-[9.5rem] sm:w-[12rem] lg:absolute lg:inset-x-0 lg:bottom-0 lg:w-[74%]">
              <source
                type="image/webp"
                srcSet="/assets/livro-3d-480.webp 480w, /assets/livro-3d-720.webp 720w, /assets/livro-3d.webp 900w"
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 12rem, 9.5rem"
              />
              <img
                src="/assets/livro-3d.png"
                width={900}
                height={1406}
                alt="Mockup 3D do e-book Devocional Family, de Rayssa Pires. A capa mostra Jesus pintando com uma família."
                fetchPriority="high"
                decoding="async"
                className="float mx-auto block h-auto w-full drop-shadow-[0_30px_40px_rgba(5,20,60,0.55)]"
              />
            </picture>
          </div>
        </figure>

        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="hidden lg:block">
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" />
              {copy.hero.eyebrow}
            </p>
          </div>

          <h1
            id="hero-titulo"
            className="mt-0 text-balance text-[2.05rem] font-extrabold leading-[1.18] tracking-tight sm:mt-2 sm:text-6xl lg:mt-6 lg:text-[3.9rem] lg:leading-[1.16]"
          >
            {copy.hero.headline}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-pretty text-[15px] leading-relaxed text-white/90 sm:text-xl lg:mx-0 lg:mt-5">
            {copy.hero.sub}
          </p>

          <ul className="mt-4 hidden flex-wrap items-center justify-center gap-2 lg:flex lg:mt-6 lg:justify-start">
            {copy.hero.seals.map((seal, index) => (
              <Seal key={seal} tone={sealTones[index] ?? "white"}>
                {seal}
              </Seal>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-center gap-3 lg:mt-8 lg:items-start lg:gap-4">
            <div className="w-full max-w-md lg:w-auto lg:max-w-none">
              <BuyLink pulse discountBadge>
                {copy.hero.cta}
              </BuyLink>
            </div>
            <div className="flex flex-col items-center gap-2 lg:items-start lg:gap-3">
              <PriceLine tone="inverse" />
              <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-semibold text-white/90 lg:justify-start">
                {copy.hero.after.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <IconCheck className="size-5 text-sun" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a className="scroll-link max-lg:mb-1" href="#por-dentro">
              {copy.hero.anchor} ↓
            </a>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
