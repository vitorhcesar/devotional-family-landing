import { copy } from "../content/landing";
import { Section, Title } from "./ui";

export function Why() {
  return (
    <Section id="por-que" className="bg-royal-deep text-white" labelledBy="porque-titulo">
      <Title id="porque-titulo" className="text-white">
        {copy.why.title}
      </Title>
      <p className="mx-auto mt-6 max-w-3xl text-pretty text-center text-xl leading-relaxed text-white sm:text-2xl">
        {copy.why.text}
      </p>
    </Section>
  );
}
