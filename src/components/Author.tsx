import { copy } from "../content/landing";
import { Eyebrow, Lead, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

export function Author() {
  return (
    <Section id="autora" className="bg-offwhite" labelledBy="autora-titulo">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span
          aria-hidden="true"
          className="grid size-20 place-items-center rounded-full bg-gradient-to-br from-blue to-blue-deep text-2xl font-extrabold text-white shadow-[0_14px_30px_-10px_rgba(12,76,181,0.6)] ring-4 ring-sun/60"
        >
          RP
        </span>
        <div className="mt-6">
          <Eyebrow>Quem escreveu</Eyebrow>
        </div>
        <Title id="autora-titulo">{copy.author.title}</Title>
        <Lead>{copy.author.text}</Lead>
      </Reveal>
    </Section>
  );
}
