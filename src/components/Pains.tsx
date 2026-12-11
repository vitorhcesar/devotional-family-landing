import { copy } from "../content/landing";
import { IconClock, IconHome, IconScreen, IconSpark } from "./Icons";
import { Section, Title } from "./ui";

const cards = [
  { icon: IconClock, wrap: "bg-sky", badge: "bg-blue-deep text-white" },
  { icon: IconSpark, wrap: "bg-butter", badge: "bg-ink text-white" },
  { icon: IconHome, wrap: "bg-sky", badge: "bg-sun text-ink" },
  { icon: IconScreen, wrap: "bg-butter", badge: "bg-blue text-white" },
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
