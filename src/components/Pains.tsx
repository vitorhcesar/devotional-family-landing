import { copy } from "../content/landing";
import { IconClock, IconHome, IconScreen, IconSpark } from "./Icons";
import { Eyebrow, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

const icons = [IconClock, IconSpark, IconHome, IconScreen];

export function Pains() {
  return (
    <Section id="dores" labelledBy="dores-titulo">
      <Reveal>
        <Eyebrow>Você se identifica?</Eyebrow>
        <Title id="dores-titulo">{copy.pains.title}</Title>
      </Reveal>
      <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
        {copy.pains.items.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item}>
              <Reveal
                delay={index * 0.08}
                className="flex h-full items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_12px_32px_-16px_rgba(12,76,181,0.35)] ring-1 ring-blue/10 sm:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue text-white">
                  <Icon className="size-6" />
                </span>
                <p className="text-lg font-semibold leading-snug text-ink">{item}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Reveal>
        <p className="mx-auto mt-12 max-w-3xl text-balance text-center text-2xl font-extrabold leading-tight text-blue-deep sm:text-4xl">
          {copy.pains.close}
        </p>
      </Reveal>
    </Section>
  );
}
