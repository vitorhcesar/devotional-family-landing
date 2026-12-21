import { useState } from "react";
import { CHECKOUT_URL, PRICE, SITE_URL } from "./config";
import { copy } from "./content/landing";
import { Audience } from "./components/Audience";
import { Author } from "./components/Author";
import { Consent } from "./components/Consent";
import { Bump } from "./components/Bump";
import { Different } from "./components/Different";
import { Faq } from "./components/Faq";
import { FinalCta } from "./components/FinalCta";
import { FloatingCta } from "./components/FloatingCta";
import { Footer } from "./components/Footer";
import { Guarantee } from "./components/Guarantee";
import { Hero } from "./components/Hero";
import { How } from "./components/How";
import { Inside } from "./components/Inside";
import { Offer } from "./components/Offer";
import { Pains } from "./components/Pains";
import { PrintBind } from "./components/PrintBind";
import { Solution } from "./components/Solution";
import { Stats } from "./components/Stats";
import { Why } from "./components/Why";

function JsonLd() {
  if (PRICE == null) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Devocional Family",
    description: copy.hero.sub,
    image: `${SITE_URL}/images/og-capa.jpg`,
    url: `${SITE_URL}/`,
    brand: { "@type": "Person", name: "Rayssa Pires" },
    inLanguage: "pt-BR",
    offers: {
      "@type": "Offer",
      url: CHECKOUT_URL,
      priceCurrency: "BRL",
      price: PRICE.toFixed(2),
      availability: "https://schema.org/InStock",
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function App() {
  const [consentBlocking, setConsentBlocking] = useState(true);

  return (
    <>
      <JsonLd />
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <main id="conteudo">
        <Hero />
        <Stats />
        <Pains />
        <Solution />
        <Different />
        <How />
        <Inside />
        <PrintBind />
        <Why />
        <Audience />
        <Bump />
        <Offer />
        <Author />
        <Guarantee />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingCta consentBlocking={consentBlocking} menuOpen={false} />
      <Consent onBannerChange={setConsentBlocking} />
    </>
  );
}
