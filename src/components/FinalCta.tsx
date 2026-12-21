import type { CSSProperties } from "react";
import { copy } from "../content/landing";
import { cn } from "../lib/cn";
import { BuyLink, Eyebrow, PriceLine, Seal, Title, sectionSpacingClass } from "./ui";
import { Reveal } from "./Reveal";

const tones = ["white", "sun"] as const;
const rainColumns = [4, 16, 29, 44, 58, 73, 88];

export function FinalCta() {
  return (
    <section
      id="comecar"
      aria-labelledby="final-titulo"
      className={cn(sectionSpacingClass, "relative isolate overflow-hidden bg-blue-deep text-white")}
    >
      <div className="rain" aria-hidden="true">
        {rainColumns.map((left, index) => (
          <span
            key={left}
            style={
              {
                left: `${left}%`,
                "--dur": `${18 + (index % 5) * 3}s`,
                "--delay": `${-index * 1.6}s`,
              } as CSSProperties
            }
          >
            {copy.rain[index % copy.rain.length]}
          </span>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-blue/60 blur-3xl" />
        <span className="drift absolute top-10 left-[6%] size-3 rounded-full bg-sun" />
        <span className="drift absolute top-16 right-[8%] size-4 rounded-full bg-white" />
        <span className="drift absolute bottom-10 left-[10%] size-3 rounded-full bg-white" />
        <span className="drift absolute right-[12%] bottom-12 size-3 rounded-full bg-sun" />
      </div>

      <Reveal className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Eyebrow light>Seu próximo passo</Eyebrow>
        <Title id="final-titulo" className="text-white">
          {copy.finalCta.title}
        </Title>
        <p className="mt-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-white/90 sm:mt-6 sm:text-2xl">
          {copy.finalCta.text}
        </p>

        <ol className="mt-6 flex w-full max-w-lg flex-wrap items-center justify-center gap-2 sm:mt-8" aria-label="Como fazer no dia a dia">
          {copy.how.steps.map((step) => (
            <li
              key={step.title}
              className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold whitespace-nowrap sm:text-sm"
            >
              {step.title}
            </li>
          ))}
        </ol>

        <div className="mt-8 w-full sm:mt-10 sm:w-auto">
          <BuyLink pulse discountBadge>
            {copy.finalCta.cta}
          </BuyLink>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <PriceLine tone="inverse" />
          <ul className="flex flex-wrap justify-center gap-2">
            {copy.finalCta.after.map((item, index) => (
              <Seal key={item} tone={tones[index] ?? "white"}>
                {item}
              </Seal>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
