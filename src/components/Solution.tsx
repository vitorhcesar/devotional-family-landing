import { copy } from "../content/landing";
import { IconCheck, IconFamily, IconPalette } from "./Icons";
import { Eyebrow, Lead, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

const tones = [
  { wrap: "bg-white text-ink", chip: "bg-blue text-white", icon: IconCheck },
  { wrap: "bg-sun text-ink", chip: "bg-ink text-white", icon: IconPalette },
  { wrap: "bg-navy text-white", chip: "bg-white/15 text-white", icon: IconFamily },
];

export function Solution() {
  return (
    <Section id="o-que-e" className="relative overflow-hidden bg-blue text-white" labelledBy="solucao-titulo">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-sun/25 blur-3xl" />
      <div className="relative">
        <Reveal>
          <Eyebrow light>O devocional</Eyebrow>
          <Title id="solucao-titulo" className="text-white">
            {copy.solution.title}
          </Title>
          <Lead className="text-white/90">{copy.solution.text}</Lead>
        </Reveal>
        <ul className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 md:grid-cols-3">
          {copy.solution.items.map((item, index) => {
            const tone = tones[index];
            const Icon = tone.icon;
            return (
              <li key={item} className="h-full">
                <Reveal
                  delay={index * 0.04}
                  className={`flex h-full items-center gap-3 rounded-2xl p-4 shadow-[0_18px_40px_-18px_rgba(5,20,60,0.6)] sm:min-h-44 sm:flex-col sm:items-stretch sm:justify-between sm:gap-6 sm:rounded-3xl sm:p-7 ${tone.wrap}`}
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl sm:size-12 sm:rounded-2xl ${tone.chip}`}>
                    <Icon className="size-5 sm:size-6" />
                  </span>
                  <span className="text-base font-extrabold leading-tight sm:text-2xl">{item}</span>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
