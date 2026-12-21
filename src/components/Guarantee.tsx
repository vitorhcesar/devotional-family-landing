import { copy } from "../content/landing";
import { Reveal } from "./Reveal";

/** Selo de 7 dias com anel que se fecha ao entrar na tela (com movimento permitido). */
export function Guarantee() {
  return (
    <section
      id="garantia"
      aria-labelledby="garantia-titulo"
      className="relative overflow-hidden bg-blue px-5 py-12 text-white sm:px-8 sm:py-14 md:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(255,255,255,0.14),transparent_60%)]" />
      <Reveal className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-6 text-center sm:gap-8 md:flex-row md:gap-10 md:text-left">
        <div className="relative size-28 shrink-0 sm:size-36">
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="60" cy="60" r="46" fill="#0c4cb5" />
            <circle cx="60" cy="60" r="52" className="seal-track" />
            <circle cx="60" cy="60" r="52" className="seal-ring" pathLength={1} transform="rotate(-90 60 60)" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold tracking-[-0.04em] text-sun sm:text-5xl">7</span>
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-white/90">dias</span>
          </div>
        </div>
        <div className="max-w-2xl">
          <h2
            id="garantia-titulo"
            className="text-balance text-[1.65rem] font-extrabold leading-[1.15] tracking-[-0.03em] sm:text-[clamp(1.75rem,4vw,2.8rem)] sm:leading-[1.12]"
          >
            {copy.guarantee.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/90 sm:mt-4 sm:text-lg">{copy.guarantee.text}</p>
        </div>
      </Reveal>
    </section>
  );
}
