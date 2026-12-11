import { copy, pasPages } from "../content/landing";
import { Gallery } from "./Gallery";
import { Lead, Section, Title } from "./ui";

export function Bump() {
  return (
    <Section id="passatempo" labelledBy="bump-titulo">
      <div className="rounded-[2rem] border-4 border-dashed border-tangerine bg-peach/50 px-5 py-12 sm:px-10">
        <Title id="bump-titulo">{copy.bump.title}</Title>
        <Lead>{copy.bump.text}</Lead>
        <div className="mt-10">
          <Gallery shots={pasPages} className="sm:grid-cols-2 lg:grid-cols-4" />
        </div>
      </div>
    </Section>
  );
}
