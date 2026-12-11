import { copy } from "../content/landing";
import { Lead, Section, Title } from "./ui";

export function Author() {
  return (
    <Section id="autora" className="bg-blush/70" labelledBy="autora-titulo">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {copy.author.photo ? (
          <img
            src={copy.author.photo}
            alt="Rayssa Pires, autora do Devocional Family."
            width={128}
            height={128}
            className="size-32 rounded-full object-cover"
          />
        ) : (
          <div className="relative grid size-36 place-items-center" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-[conic-gradient(#f13b4a,#f5c518,#14915a,#1e7adf,#fc8430,#f13b4a)]" />
            <span className="relative grid size-28 place-items-center rounded-full bg-royal-deep text-4xl font-extrabold text-white">
              {copy.author.initials}
            </span>
          </div>
        )}
        <div className="mt-8">
          <Title id="autora-titulo">{copy.author.title}</Title>
          <Lead>{copy.author.text}</Lead>
        </div>
      </div>
    </Section>
  );
}
