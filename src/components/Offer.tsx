import { copy } from "../content/landing";
import { IconCheck } from "./Icons";
import { BuyLink, Eyebrow, PriceStack, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

export function Offer() {
  return (
    <Section id="comprar" className="bg-blue-deep text-white" labelledBy="oferta-titulo">
      <Reveal>
        <Eyebrow light>Oferta</Eyebrow>
        <Title id="oferta-titulo" className="text-white">
          {copy.offer.title}
        </Title>
      </Reveal>

      <Reveal className="mt-12">
        <div className="price-frame mx-auto max-w-5xl">
          <div aria-hidden="true" className="price-spin" />
          <div className="price-body grid gap-10 px-6 py-10 sm:px-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-12 md:py-12">
            <div className="flex flex-col items-center gap-5 text-center">
              <picture>
                <source srcSet="/assets/livro-3d.webp" type="image/webp" />
                <img
                  src="/assets/livro-3d.png"
                  width={900}
                  height={1406}
                  alt="Capa do Devocional Family, de Rayssa Pires."
                  loading="lazy"
                  decoding="async"
                  className="float mx-auto block h-auto w-40 drop-shadow-[0_24px_30px_rgba(5,20,60,0.5)] sm:w-48"
                />
              </picture>
              <PriceStack tone="inverse" />
              <p className="max-w-xs text-lg font-semibold leading-snug text-white/90">{copy.offer.note}</p>
            </div>

            <div>
              <ul className="grid gap-3">
                {copy.offer.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg font-semibold leading-snug">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-sun text-ink">
                      <IconCheck className="size-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-white/10 px-4 py-3 text-base font-bold leading-snug text-white">
                {copy.offer.optional}
              </p>
              <div className="mt-8">
                <BuyLink discountBadge className="w-full">
                  {copy.offer.cta}
                </BuyLink>
              </div>
              <p className="mt-5 inline-flex rounded-full bg-white px-4 py-2 text-base font-extrabold text-blue-deep">
                {copy.offer.guarantee}
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
