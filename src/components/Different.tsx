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
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {copy.different.items.map((item, index) => {
          const Icon = icons[index];
          return (
            <li key={item.title}>
              <Reveal
                delay={index * 0.08}
                className="flex h-full gap-5 rounded-3xl bg-white p-6 shadow-[0_12px_32px_-18px_rgba(12,76,181,0.35)] ring-1 ring-blue/10 sm:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky text-blue-deep">
                  <Icon className="size-6" />
                </span>
                <p className="text-xl font-extrabold leading-snug">
                  {item.title}
                  <span className="mt-1 block text-base font-semibold text-muted">{item.text}</span>
                </p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
