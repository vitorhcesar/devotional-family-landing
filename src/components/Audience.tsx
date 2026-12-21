import { copy } from "../content/landing";
import { IconCheck } from "./Icons";
import { Eyebrow, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

export function Audience() {
  return (
    <Section id="para-quem" className="bg-sky" labelledBy="quem-titulo">
      <Reveal>
        <Eyebrow>Para quem é</Eyebrow>
        <Title id="quem-titulo">{copy.audience.title}</Title>
      </Reveal>
      <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
        {copy.audience.items.map((item, index) => (
          <li key={item}>
            <Reveal
              delay={index * 0.08}
              className="flex h-full items-center gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_10px_24px_-14px_rgba(12,76,181,0.35)] ring-1 ring-blue/10 sm:gap-4 sm:rounded-3xl sm:px-5 sm:py-5"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-deep text-white sm:size-10">
                <IconCheck className="size-4 sm:size-5" />
              </span>
              <p className="text-[15px] font-semibold leading-snug sm:text-lg">{item}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
