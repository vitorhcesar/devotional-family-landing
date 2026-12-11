import { copy } from "../content/landing";
import { IconCheck } from "./Icons";
import { Section, Title } from "./ui";

export function Audience() {
  return (
    <Section id="para-quem" className="bg-mint/60" labelledBy="quem-titulo">
      <Title id="quem-titulo">{copy.audience.title}</Title>
      <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
        {copy.audience.items.map((item) => (
          <li key={item} className="flex items-center gap-4 rounded-[1.6rem] bg-white px-5 py-5 shadow-[0_10px_24px_rgba(28,36,51,0.05)]">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf-deep text-white">
              <IconCheck className="size-6" />
            </span>
            <p className="text-lg font-bold leading-snug">{item}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
