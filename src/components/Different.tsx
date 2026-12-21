import { copy } from "../content/landing";
import { IconBook, IconChat, IconHands, IconSpark } from "./Icons";
import { Eyebrow, Lead, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

const icons = [IconSpark, IconChat, IconHands, IconBook];

export function Different() {
  return (
    <Section id="diferente" labelledBy="diferente-titulo">
      <Reveal>
        <Eyebrow>Por que ele é diferente</Eyebrow>
        <Title id="diferente-titulo">{copy.different.title}</Title>
        <Lead>{copy.different.text}</Lead>
      </Reveal>
      <ul className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4">
        {copy.different.items.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item.title}>
              <Reveal
                delay={index * 0.03}
                className="flex h-full gap-3 rounded-2xl bg-white p-4 shadow-[0_12px_32px_-18px_rgba(12,76,181,0.35)] ring-1 ring-blue/10 sm:gap-5 sm:rounded-3xl sm:p-7"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky text-blue-deep sm:size-12 sm:rounded-2xl">
                  <Icon className="size-5 sm:size-6" />
                </span>
                <p className="text-base font-extrabold leading-snug sm:text-xl">
                  {item.title}
                  <span className="mt-1 block text-sm font-semibold text-muted sm:text-base">{item.text}</span>
                </p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
