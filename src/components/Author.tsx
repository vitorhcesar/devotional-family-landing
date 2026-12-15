import { copy } from "../content/landing";
import { Lead, Section, Title } from "./ui";

export function Author() {
  return (
    <Section id="autora" className="bg-butter" labelledBy="autora-titulo">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Title id="autora-titulo">{copy.author.title}</Title>
        <Lead>{copy.author.text}</Lead>
      </div>
    </Section>
  );
}
