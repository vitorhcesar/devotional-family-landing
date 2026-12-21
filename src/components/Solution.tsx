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
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {copy.solution.items.map((item, index) => {
            const tone = tones[index];
            const Icon = tone.icon;
            return (
              <li key={item} className="h-full">
                <Reveal
                  delay={index * 0.1}
                  className={`flex h-full min-h-44 flex-col justify-between gap-6 rounded-3xl p-7 shadow-[0_18px_40px_-18px_rgba(5,20,60,0.6)] ${tone.wrap}`}
                >
                  <span className={`grid size-12 place-items-center rounded-2xl ${tone.chip}`}>
                    <Icon className="size-6" />
                  </span>
                  <span className="text-2xl font-extrabold leading-tight">{item}</span>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
