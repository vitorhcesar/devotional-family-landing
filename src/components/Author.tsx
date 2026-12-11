import { copy } from "../content/landing";
import { Lead, Section, Title } from "./ui";

export function Author() {
  return (
    <Section id="autora" className="bg-butter" labelledBy="autora-titulo">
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
            <span className="absolute inset-0 rounded-full bg-[conic-gradient(#0c4cb5_0deg,#0c4cb5_58deg,#ffffff_58deg,#ffffff_72deg,#ffd400_72deg,#ffd400_140deg,#101820_140deg,#101820_188deg,#1565d8_188deg,#1565d8_250deg,#ffffff_250deg,#ffffff_264deg,#ffd400_264deg,#ffd400_330deg,#0c4cb5_330deg,#0c4cb5_360deg)]" />
            <span className="relative grid size-28 place-items-center rounded-full bg-blue-deep text-4xl font-extrabold text-white">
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
