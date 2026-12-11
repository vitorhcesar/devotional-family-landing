import { copy, devPages } from "../content/landing";
import { Gallery } from "./Gallery";
import { Section, Title } from "./ui";

const tones = ["bg-blue-deep text-white", "bg-sun text-ink", "bg-ink text-white", "bg-blue text-white", "bg-butter text-ink"];

export function Inside() {
  return (
    <Section id="por-dentro" className="bg-sky" labelledBy="dentro-titulo">
      <Title id="dentro-titulo">{copy.inside.title}</Title>
      <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
        {copy.inside.items.map((item, index) => (
          <li key={item} className={`rounded-full px-5 py-3 text-center text-base font-bold sm:text-lg ${tones[index]}`}>
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-12">
        <Gallery shots={devPages} className="sm:grid-cols-3 lg:grid-cols-5" />
      </div>
    </Section>
  );
}
