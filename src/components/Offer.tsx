import { copy } from "../content/landing";
import { IconCheck } from "./Icons";
import { CheckoutDock } from "./Checkout";
import { BuyLink, PriceStack, Section, Title } from "./ui";

export function Offer() {
  return (
    <Section id="comprar" labelledBy="oferta-titulo">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_50px_rgba(28,36,51,0.08)]">
        <div className="flex h-2" aria-hidden="true">
          <span className="flex-1 bg-blue-deep" />
          <span className="flex-1 bg-sun" />
          <span className="flex-1 bg-ink" />
          <span className="flex-1 bg-blue" />
          <span className="flex-1 bg-butter" />
        </div>
        <div className="px-6 py-12 sm:px-12">
          <Title id="oferta-titulo">{copy.offer.title}</Title>
          <ul className="mx-auto mt-8 grid max-w-xl gap-3 text-left">
            {copy.offer.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg font-semibold">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-blue-deep text-white">
                  <IconCheck className="size-4" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-xl rounded-2xl bg-butter px-4 py-3 text-center font-bold">{copy.offer.optional}</p>
          <div className="mt-8">
            <PriceStack />
          </div>
          <p className="mt-4 text-center text-lg font-bold text-ink">{copy.offer.note}</p>
          <div className="mt-8 flex w-full flex-col items-center gap-4">
            <BuyLink>{copy.offer.cta}</BuyLink>
            <p className="rounded-full bg-sky px-4 py-2 text-base font-extrabold text-blue-deep">{copy.offer.guarantee}</p>
          </div>
        </div>
      </div>
      <CheckoutDock />
    </Section>
  );
}
