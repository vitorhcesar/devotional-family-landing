import { copy } from "../content/landing";
import { cn } from "../lib/cn";
import { BuyLink, PriceLine, Seal, Title, sectionSpacingClass } from "./ui";

const tones = ["white", "sun"] as const;

export function FinalCta() {
  return (
    <section id="comecar" aria-labelledby="final-titulo" className={cn(sectionSpacingClass, "relative overflow-hidden bg-blue-deep text-white")}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="drift absolute left-[5%] top-8 size-3 rounded-full bg-sun" />
        <span className="drift absolute right-[6%] top-12 size-4 rounded-full bg-white" />
        <span className="drift absolute bottom-8 left-[4%] size-3 rounded-full bg-sun" />
        <span className="drift absolute right-[5%] bottom-8 size-3 rounded-full bg-white" />
      </div>
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Title id="final-titulo" className="text-white">
          {copy.finalCta.title}
        </Title>
        <p className="mt-6 max-w-2xl text-pretty text-xl leading-relaxed sm:text-2xl">{copy.finalCta.text}</p>
        <div className="mt-8 w-full">
          <BuyLink>{copy.finalCta.cta}</BuyLink>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <PriceLine tone="inverse" />
          <ul className="flex flex-wrap justify-center gap-2">
            {copy.finalCta.after.map((item, index) => (
              <Seal key={item} tone={tones[index] ?? "white"}>
                {item}
              </Seal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
