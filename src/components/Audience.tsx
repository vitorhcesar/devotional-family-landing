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
      <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
        {copy.audience.items.map((item, index) => (
          <li key={item}>
            <Reveal
              delay={index * 0.08}
              className="flex h-full items-center gap-4 rounded-3xl bg-white px-5 py-5 shadow-[0_10px_24px_-14px_rgba(12,76,181,0.35)] ring-1 ring-blue/10"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-deep text-white">
                <IconCheck className="size-5" />
              </span>
              <p className="text-lg font-semibold leading-snug">{item}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
