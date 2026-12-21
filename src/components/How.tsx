import { copy } from "../content/landing";
import { Eyebrow, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

const numberTones = ["bg-sun text-ink", "bg-white text-blue-deep", "bg-sun text-ink", "bg-white text-blue-deep"];

export function How() {
  return (
    <Section id="como-funciona" className="relative overflow-hidden bg-blue-deep text-white" labelledBy="como-titulo">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 size-96 rounded-full bg-blue/60 blur-3xl" />
      <div className="relative">
        <Reveal>
          <Eyebrow light>Como funciona</Eyebrow>
          <Title id="como-titulo" className="text-white">
            {copy.how.title}
          </Title>
        </Reveal>

        <div className="relative mt-10 sm:mt-14">
          <svg aria-hidden="true" className="steps-svg pointer-events-none hidden xl:block" viewBox="0 0 100 2" preserveAspectRatio="none">
            <line x1="0" y1="1" x2="100" y2="1" stroke="rgba(255,255,255,0.3)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              className="steps-stroke"
              stroke="#ffd400"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              pathLength="1"
            />
          </svg>
          <ol className="relative grid list-none gap-6 sm:grid-cols-2 sm:gap-8 xl:grid-cols-4 xl:gap-6">
            {copy.how.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.04} className="flex h-full flex-col items-center text-center">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 grid size-11 place-items-center rounded-full text-lg font-extrabold shadow-[0_10px_24px_-8px_rgba(5,20,60,0.7)] ring-4 ring-blue-deep sm:size-14 sm:text-2xl sm:ring-8 ${numberTones[index]}`}
                  >
                    {index + 1}
                  </span>
                  <p className="mt-3 text-base font-extrabold leading-snug sm:mt-5 sm:text-xl">
                    <span className="sr-only">Passo {index + 1}. </span>
                    {step.title}
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm font-semibold leading-relaxed text-white/85 sm:mt-2 sm:text-base">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal>
          <p className="mx-auto mt-10 max-w-3xl rounded-2xl bg-sun px-5 py-4 text-center text-base font-extrabold leading-snug text-ink sm:mt-14 sm:rounded-3xl sm:px-6 sm:py-5 sm:text-2xl">
            {copy.how.close}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
