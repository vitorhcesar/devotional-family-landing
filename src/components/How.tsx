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

        <div className="relative mt-14">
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
          <ol className="relative grid list-none gap-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {copy.how.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.1} className="flex h-full flex-col items-center text-center">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 grid size-14 place-items-center rounded-full text-2xl font-extrabold shadow-[0_10px_24px_-8px_rgba(5,20,60,0.7)] ring-8 ring-blue-deep ${numberTones[index]}`}
                  >
                    {index + 1}
                  </span>
                  <p className="mt-5 text-xl font-extrabold leading-snug">
                    <span className="sr-only">Passo {index + 1}. </span>
                    {step.title}
                  </p>
                  <p className="mt-2 max-w-xs text-base font-semibold leading-relaxed text-white/85">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal>
          <p className="mx-auto mt-14 max-w-3xl rounded-3xl bg-sun px-6 py-5 text-center text-xl font-extrabold leading-snug text-ink sm:text-2xl">
            {copy.how.close}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
