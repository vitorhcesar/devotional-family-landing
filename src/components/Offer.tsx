import { PRICE, PRICE_FROM, formatBRL } from "../config";
import { copy } from "../content/landing";
import { IconCheck } from "./Icons";
import { BuyLink, Eyebrow, Section, Title } from "./ui";
import { Reveal } from "./Reveal";

function offerDiscount() {
  if (PRICE == null || PRICE_FROM == null || PRICE_FROM <= PRICE) return null;
  return {
    percent: Math.round((1 - PRICE / PRICE_FROM) * 100),
    from: formatBRL(PRICE_FROM),
    current: formatBRL(PRICE),
  };
}

export function Offer() {
  const discount = offerDiscount();
  const current = PRICE != null ? formatBRL(PRICE) : null;

  return (
    <Section
      id="comprar"
      className="relative overflow-hidden bg-blue-deep text-white"
      labelledBy="oferta-titulo"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,212,0,0.18),transparent_58%)]"
      />

      <Reveal className="relative">
        <Eyebrow light>Oferta</Eyebrow>
        <Title id="oferta-titulo" className="text-white">
          {copy.offer.title}
        </Title>
      </Reveal>

      <Reveal className="relative mt-12">
        <article className="offer-card mx-auto max-w-5xl">
          {discount ? (
            <p className="offer-card-stamp">
              <span className="offer-card-stamp-value">-{discount.percent}%</span>
              <span className="offer-card-stamp-label">hoje</span>
            </p>
          ) : null}

          <div className="grid gap-10 px-6 pt-12 pb-10 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12 lg:py-12">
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
                  className="float mx-auto block h-auto w-44 drop-shadow-[0_22px_28px_rgba(12,76,181,0.28)] sm:w-52"
                />
              </picture>

              {current ? (
                <p className="flex flex-col items-center gap-1">
                  {discount ? (
                    <span className="text-lg font-semibold text-muted line-through decoration-2">
                      De {discount.from}
                    </span>
                  ) : null}
                  <span className="text-5xl font-extrabold tracking-tight text-blue-deep sm:text-6xl">
                    {current}
                  </span>
                </p>
              ) : null}

              <p className="max-w-xs text-lg font-semibold leading-snug text-muted">{copy.offer.note}</p>
            </div>

            <div>
              <ul className="grid gap-3">
                {copy.offer.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg font-semibold leading-snug text-ink">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-sun text-ink">
                      <IconCheck className="size-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-sky px-4 py-3 text-base font-bold leading-snug text-blue-deep">
                {copy.offer.optional}
              </p>
              <div className="offer-card-cta mt-8">
                <BuyLink discountBadge className="w-full">
                  {copy.offer.cta}
                </BuyLink>
              </div>
              <p className="mt-5 inline-flex rounded-full bg-butter px-4 py-2 text-base font-extrabold text-ink">
                {copy.offer.guarantee}
              </p>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
