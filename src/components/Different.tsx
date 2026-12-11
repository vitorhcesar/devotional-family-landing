import { copy } from "../content/landing";
import { IconBook, IconChat, IconHands, IconSpark } from "./Icons";
import { Lead, Section, Title } from "./ui";

const tones = [
  { card: "bg-white", badge: "bg-royal-deep text-white", icon: IconSpark },
  { card: "bg-white", badge: "bg-coral-deep text-white", icon: IconChat },
  { card: "bg-white", badge: "bg-leaf-deep text-white", icon: IconHands },
  { card: "bg-white", badge: "bg-tangerine text-ink", icon: IconBook },
];

export function Different() {
  return (
    <Section id="diferente" className="bg-butter/80" labelledBy="diferente-titulo">
      <Title id="diferente-titulo">{copy.different.title}</Title>
      <Lead>{copy.different.text}</Lead>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {copy.different.items.map((item, index) => {
          const tone = tones[index];
          const Icon = tone.icon;
          return (
            <li key={item.title} className={`rounded-[1.8rem] px-6 py-6 shadow-[0_12px_30px_rgba(28,36,51,0.06)] ${tone.card}`}>
              <span className={`grid size-12 place-items-center rounded-full ${tone.badge}`}>
                <Icon className="size-6" />
              </span>
              <p className="mt-4 text-xl font-extrabold leading-snug">
                {item.title}: <span className="font-semibold text-muted">{item.text}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
