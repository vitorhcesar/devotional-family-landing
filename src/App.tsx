import { useState } from "react";
import { PRICE } from "./config";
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
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { How } from "./components/How";
import { Inside } from "./components/Inside";
import { Offer } from "./components/Offer";
import { Pains } from "./components/Pains";
import { PrintBind } from "./components/PrintBind";
import { Solution } from "./components/Solution";
import { Why } from "./components/Why";

function JsonLd() {
  if (PRICE == null) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Devocional Family",
    description: copy.hero.sub,
    image: "/images/og-capa.jpg",
    brand: { "@type": "Person", name: "Rayssa Pires" },
    inLanguage: "pt-BR",
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: PRICE.toFixed(2),
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [consentBlocking, setConsentBlocking] = useState(true);

  return (
    <>
      <JsonLd />
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header onMenuOpenChange={setMenuOpen} />
      <main id="conteudo">
        <Hero />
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
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingCta consentBlocking={consentBlocking} menuOpen={menuOpen} />
      <Consent onBannerChange={setConsentBlocking} />
    </>
  );
}
