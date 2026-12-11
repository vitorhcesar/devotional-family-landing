import { copy } from "../content/landing";
import { IconCheck, IconFamily, IconPalette } from "./Icons";
import { Lead, Section, Title } from "./ui";

const tones = [
  { wrap: "bg-royal-deep text-white", icon: IconCheck },
  { wrap: "bg-coral-deep text-white", icon: IconPalette },
  { wrap: "bg-leaf-deep text-white", icon: IconFamily },
];

export function Solution() {
  return (
    <Section id="o-que-e" className="bg-mist/70" labelledBy="solucao-titulo">
      <Title id="solucao-titulo">{copy.solution.title}</Title>
      <Lead>{copy.solution.text}</Lead>
      <ul className="mt-12 flex flex-wrap justify-center gap-4">
        {copy.solution.items.map((item, index) => {
          const tone = tones[index];
          const Icon = tone.icon;
          return (
            <li
              key={item}
              className={`flex min-h-28 w-full items-center justify-center gap-3 rounded-[1.8rem] px-6 py-6 text-center text-2xl font-extrabold leading-tight sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] ${tone.wrap}`}
            >
              <Icon className="size-8 shrink-0" />
              <span>{item}</span>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
