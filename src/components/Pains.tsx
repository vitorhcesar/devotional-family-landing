import { copy } from "../content/landing";
import { IconClock, IconHome, IconScreen, IconSpark } from "./Icons";
import { Section, Title } from "./ui";

const cards = [
  { icon: IconClock, wrap: "bg-blush", badge: "bg-coral-deep text-white" },
  { icon: IconSpark, wrap: "bg-butter", badge: "bg-tangerine text-ink" },
  { icon: IconHome, wrap: "bg-mist", badge: "bg-royal-deep text-white" },
  { icon: IconScreen, wrap: "bg-mint", badge: "bg-leaf-deep text-white" },
];

export function Pains() {
  return (
    <Section id="dores" className="bg-white/80" labelledBy="dores-titulo">
      <Title id="dores-titulo">{copy.pains.title}</Title>
      <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2">
        {copy.pains.items.map((item, index) => {
          const card = cards[index];
          const Icon = card.icon;
          return (
            <li key={item} className={`flex items-center gap-4 rounded-[1.8rem] px-5 py-6 sm:px-6 ${card.wrap}`}>
              <span className={`grid size-14 shrink-0 place-items-center rounded-full ${card.badge}`}>
                <Icon className="size-7" />
              </span>
              <p className="text-lg font-bold leading-snug sm:text-xl">{item}</p>
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-12 max-w-3xl text-balance text-center text-2xl font-extrabold leading-tight sm:text-4xl">
        {copy.pains.close}
      </p>
    </Section>
  );
}
