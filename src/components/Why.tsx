import { copy } from "../content/landing";
import { Eyebrow, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

export function Why() {
  return (
    <Section id="por-que" className="relative overflow-hidden bg-blue text-white" labelledBy="porque-titulo">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-blue-deep blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-sun/25 blur-3xl" />
      <Reveal className="relative">
        <Eyebrow light>Por que agora</Eyebrow>
        <Title id="porque-titulo" className="text-white">
          {copy.why.title}
        </Title>
        <p className="mx-auto mt-4 max-w-3xl text-pretty text-center text-[15px] leading-relaxed text-white/90 sm:mt-6 sm:text-2xl">
          {copy.why.text}
        </p>
      </Reveal>
    </Section>
  );
}
