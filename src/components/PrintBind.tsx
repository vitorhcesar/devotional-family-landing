import { copy } from "../content/landing";
import { BuyLink, Lead, Section, Title } from "./ui";

const tones = [
  { wrap: "bg-sky", badge: "bg-blue-deep text-white" },
  { wrap: "bg-butter", badge: "bg-ink text-white" },
  { wrap: "bg-sky", badge: "bg-sun text-ink" },
];

export function PrintBind() {
  return (
    <Section id="imprimir" className="bg-white" labelledBy="imprimir-titulo">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(16rem,0.88fr)] lg:gap-x-14 lg:gap-y-8">
        <div>
          <Title id="imprimir-titulo" className="lg:text-left">
            {copy.printBind.title}
          </Title>
          <Lead className="lg:mx-0 lg:text-left">{copy.printBind.lead}</Lead>
        </div>

        <figure className="relative isolate mx-auto w-full max-w-[16.5rem] sm:max-w-xs lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[22rem]">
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
              className="float mx-auto h-auto w-full"
            />
          </picture>
        </figure>

        <div>
          <ol className="grid list-none gap-3">
            {copy.printBind.steps.map((step, index) => (
              <li key={step.title} className={`flex items-center gap-4 rounded-[1.6rem] px-5 py-5 ${tones[index].wrap}`}>
                <span
                  aria-hidden="true"
                  className={`grid size-12 shrink-0 place-items-center rounded-full text-xl font-extrabold ${tones[index].badge}`}
                >
                  {index + 1}
                </span>
                <p className="text-left text-lg font-bold leading-snug">
                  {step.title}: <span className="font-semibold text-muted">{step.text}</span>
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-[1.6rem] bg-butter px-6 py-5 text-center text-xl font-extrabold leading-snug text-ink">
            {copy.printBind.close}
          </p>
          <div className="mt-6">
            <BuyLink>{copy.offer.cta}</BuyLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
