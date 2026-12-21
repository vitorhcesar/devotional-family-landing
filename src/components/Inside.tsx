import { copy, devPages } from "../content/landing";
import { Gallery } from "./Gallery";
import { Eyebrow, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

const tones = [
  "bg-blue text-white",
  "bg-sun text-ink",
  "bg-ink text-white",
  "bg-blue-deep text-white",
  "bg-butter text-ink",
];

export function Inside() {
  return (
    <Section id="por-dentro" className="bg-white" labelledBy="dentro-titulo">
      <Reveal>
        <Eyebrow>Por dentro</Eyebrow>
        <Title id="dentro-titulo">{copy.inside.title}</Title>
      </Reveal>

      <Reveal className="mt-8 sm:mt-10">
        <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2 sm:gap-3">
          {copy.inside.items.map((item, index) => (
            <li
              key={item}
              className={`rounded-full px-3.5 py-2 text-center text-sm font-bold shadow-sm sm:px-5 sm:py-2.5 sm:text-lg ${tones[index]}`}
            >
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-10 sm:mt-14">
        <Gallery shots={devPages} className="sm:grid-cols-3 lg:grid-cols-6" />
      </Reveal>
    </Section>
  );
}
