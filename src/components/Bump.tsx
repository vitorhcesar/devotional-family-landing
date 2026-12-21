import { copy, pasPages } from "../content/landing";
import { Gallery } from "./Gallery";
import { Eyebrow, Lead, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

export function Bump() {
  return (
    <Section id="passatempo" className="bg-offwhite" labelledBy="bump-titulo">
      <Reveal className="rounded-[2rem] border-2 border-dashed border-blue/35 bg-white px-5 py-12 shadow-[0_18px_40px_-24px_rgba(12,76,181,0.35)] sm:px-10">
        <Eyebrow>Bônus opcional</Eyebrow>
        <Title id="bump-titulo">{copy.bump.title}</Title>
        <Lead>{copy.bump.text}</Lead>
        <div className="mt-12">
          <Gallery shots={pasPages} className="sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </Reveal>
    </Section>
  );
}
