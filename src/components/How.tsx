import { copy } from "../content/landing";
import { Section, Title } from "./ui";

const numberTones = ["bg-tangerine text-ink", "bg-leaf-deep text-white", "bg-royal-deep text-white", "bg-coral-deep text-white"];

export function How() {
  return (
    <Section id="como-funciona" labelledBy="como-titulo">
      <Title id="como-titulo">{copy.how.title}</Title>
      <ol className="mt-12 grid list-none gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {copy.how.steps.map((step, index) => (
          <li key={step.title} className="rounded-[1.8rem] bg-white px-5 py-6 shadow-[0_12px_30px_rgba(28,36,51,0.06)]">
            <span
              aria-hidden="true"
              className={`grid size-12 place-items-center rounded-full text-xl font-extrabold ${numberTones[index]}`}
            >
              {index + 1}
            </span>
            <p className="mt-4 text-lg font-bold leading-snug">
              {step.title}: <span className="font-semibold text-muted">{step.text}</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-10 max-w-3xl rounded-[1.6rem] bg-mint px-6 py-5 text-center text-xl font-extrabold leading-snug sm:text-2xl">
        {copy.how.close}
      </p>
    </Section>
  );
}
