import { copy } from "../content/landing";
import { Reveal } from "./Reveal";
import { Eyebrow, Lead, Section, Title } from "./ui";

export function Author() {
  return (
    <Section id="autora" className="bg-offwhite" labelledBy="autora-titulo">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mt-6">
          <Eyebrow>Quem escreveu</Eyebrow>
        </div>
        <Title id="autora-titulo">{copy.author.title}</Title>
        <Lead>{copy.author.text}</Lead>
      </Reveal>
    </Section>
  );
}
