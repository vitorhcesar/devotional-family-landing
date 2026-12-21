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
      <ul className="mx-auto mt-8 grid max-w-5xl gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
        {copy.pains.items.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item}>
              <Reveal
                delay={index * 0.03}
                className="flex h-full items-center gap-3 rounded-2xl bg-white p-4 shadow-[0_12px_32px_-16px_rgba(12,76,181,0.35)] ring-1 ring-blue/10 sm:gap-4 sm:rounded-3xl sm:p-6"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue text-white sm:size-12 sm:rounded-2xl">
                  <Icon className="size-5 sm:size-6" />
                </span>
                <p className="text-[15px] font-semibold leading-snug text-ink sm:text-lg">{item}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Reveal>
        <p className="mx-auto mt-8 max-w-3xl text-balance text-center text-xl font-extrabold leading-tight text-blue-deep sm:mt-12 sm:text-4xl">
          {copy.pains.close}
        </p>
      </Reveal>
    </Section>
  );
}
