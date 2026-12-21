import { copy } from "../content/landing";
import { BuyLink, Eyebrow, Lead, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

const numberTones = ["bg-blue text-white", "bg-sun text-ink", "bg-ink text-white"];

export function PrintBind() {
  return (
    <Section id="imprimir" className="bg-offwhite" labelledBy="imprimir-titulo">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="order-2 lg:order-1">
          <Reveal>
            <Eyebrow>Impressão</Eyebrow>
            <Title id="imprimir-titulo" className="lg:text-left">
              {copy.printBind.title}
            </Title>
            <Lead className="lg:mx-0 lg:text-left">{copy.printBind.lead}</Lead>
          </Reveal>

          <ol className="mt-6 grid list-none gap-3 sm:mt-8">
            {copy.printBind.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal
                  delay={index * 0.03}
                  className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_28px_-16px_rgba(12,76,181,0.35)] ring-1 ring-blue/10 sm:gap-4 sm:rounded-3xl sm:p-5"
                >
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full text-base font-extrabold sm:size-11 sm:text-lg ${numberTones[index]}`}
                  >
                    {index + 1}
                  </span>
                  <p className="text-left text-base font-bold leading-snug sm:text-lg">
                    {step.title}
                    <span className="block text-sm font-semibold text-muted sm:text-base">{step.text}</span>
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal>
            <p className="mt-5 rounded-2xl bg-butter px-5 py-3.5 text-center text-base font-extrabold leading-snug text-ink sm:mt-6 sm:rounded-3xl sm:px-6 sm:py-4 sm:text-lg lg:text-left">
              {copy.printBind.close}
            </p>
            <div className="mt-6 flex justify-center sm:mt-8 lg:justify-start">
              <BuyLink>{copy.offer.cta}</BuyLink>
            </div>
          </Reveal>
        </div>

        <figure className="relative isolate order-1 mx-auto w-full max-w-[12.5rem] sm:max-w-xs lg:order-2 lg:max-w-[24rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] top-[12%] -z-10 h-[68%] rounded-full bg-[radial-gradient(circle,rgba(255,212,0,0.55),rgba(255,212,0,0.2)_46%,transparent_70%)] blur-2xl"
          />
          <picture>
            <source srcSet="/assets/livro-3d.webp" type="image/webp" />
            <img
              src="/assets/livro-3d.png"
              width={900}
              height={1406}
              alt="Mockup do Devocional Family como livro físico, de Rayssa Pires, para imprimir e encadernar."
              loading="lazy"
              decoding="async"
              className="float mx-auto h-auto w-full drop-shadow-[0_30px_40px_rgba(12,76,181,0.25)]"
            />
          </picture>
        </figure>
      </div>
    </Section>
  );
}
