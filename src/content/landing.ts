import { BUMP_PRICE, PRICE, formatBRL } from "../config";

const price = PRICE != null ? formatBRL(PRICE) : "";
const bump = BUMP_PRICE != null ? formatBRL(BUMP_PRICE) : "";

/**
 * Textos visíveis da página. A copy é a versão enxuta.
 * Preços entram a partir de src/config.ts.
 */
export const copy = {
  marquee: [
    "380 devocionais",
    "1 Pedro (NVI)",
    "Para pais e filhos",
    "Perguntas que fazem pensar",
    "Atividades para fazer juntos",
    "PDF para imprimir",
    "Acesso imediato",
  ],
  /** Palavras que caem no fundo do hero e da chamada final (equivalente ao código da referência). */
  rain: [
    "1 Pedro 1:3",
    "esperança viva",
    "graça",
    "fé",
    "oração",
    "família",
    "Palavra",
    "amor",
    "1 Pedro 2:2",
    "confiança",
    "em casa",
    "juntos",
  ],
  stats: [
    { value: 380, label: "devocionais prontos" },
    { value: 1, label: "livro: 1 Pedro" },
    { value: 6, label: "anos: idade mínima" },
    { value: 7, label: "dias de garantia" },
  ],
  hero: {
    eyebrow: "Devocional em PDF para pais e filhos",
    /** Trecho da headline que recebe o destaque amarelo. */
    highlight: "Palavra de Deus",
    anchor: "Ver o que tem dentro",
    seals: [
      "A partir de 6 anos",
      // "Mais profundo que os devocionais infantis comuns",
      "Feito para seu filho entender e pensar sobre a fé",
    ],
    // headline: "Seu filho precisa ouvir a Palavra de Deus pela sua voz",
    // sub: "380 devocionais em 1 Pedro, prontos para você ler com seu filho. Mais que uma historinha: aqui ele entende o evangelho e aprende a pensar sobre a fé.",
    headline: "Seu filho precisa ouvir a Palavra de Deus pela sua voz",
    sub: "Sem tempo para preparar uma palavra ou explicar o texto? O Devocional Family tem 380 devocionais baseados em 1 Pedro, prontos para você ler com seu filho.",
    cta: "Quero edificar meu filho em casa",
    after: ["Acesso imediato após a compra", "Garantia de 7 dias"],
  },
  pains: {
    title: "Pais, vocês já sentiram isso?",
    items: [
      "Pouco tempo para o devocional com os filhos.",
      "Não sabem por onde começar.",
      "Querem que o filho ouça a Palavra de vocês, e não só na igreja.",
      "O celular e a TV tomam a atenção dele.",
    ],
    close: "A fé do seu filho começa em casa, com vocês.",
  },
  solution: {
    title: "Conheça o Devocional Family",
    text: "380 devocionais para pais e filhos lerem juntos, baseados em 1 Pedro (NVI). Mais de um ano, um por dia, com dias de sobra para os recomeços.",
    items: [
      "Tudo pronto em cada página",
      "Colorido e divertido",
      "Para a família toda",
    ],
  },
  different: {
    title: "Não é só historinha. É fundamento.",
    text: "O Devocional Family prepara seu filho para o evangelho. Pelas perguntas e atividades de cada página, ele entende o que crê e desenvolve o senso crítico.",
    items: [
      {
        title: "Perguntas que fazem pensar",
        text: "a criança diz o que entendeu e por quê.",
      },
      {
        title: '"Por que você acha isso?"',
        text: "conversa, não resposta pronta.",
      },
      {
        title: "Atividades para fazer junto",
        text: "aprender fazendo.",
      },
      {
        title: 'Simples, sem ser "de bebê"',
        text: "assuntos sérios, na medida da criança.",
      },
    ],
  },
  how: {
    title: "Poucos minutos, sempre na mesma ordem",
    steps: [
      {
        title: "Leiam antes",
        text: "leiam o devocional do dia antes de fazer com seu filho.",
      },
      {
        title: "Leiam juntos",
        text: "em voz alta, sem telas.",
      },
      {
        title: "Perguntem e façam",
        text: "as perguntas e a atividade do dia.",
      },
      {
        title: "Orem juntos",
        text: "seu filho ora com as próprias palavras.",
      },
    ],
    close: "Perderam um dia? Sem culpa. Retomem de onde pararam.",
  },
  inside: {
    title: "Cada página, um devocional completo",
    items: [
      "Tema",
      "Texto base (1 Pedro, NVI)",
      "Leitura do dia",
      "Para fazer junto (quando houver)",
      "1 a 3 perguntas para pensar e responder",
    ],
  },
  printBind: {
    title: "Imprimam e encadernem",
    lead: "Pai e mãe, o PDF chega pronto. É possível imprimir e encadernar.",
    steps: [
      {
        title: "Imprimam em A4",
        text: 'O PDF tem 210 por 280 mm. Na hora de imprimir, escolham "ajustar à página".',
      },
      {
        title: "Encadernem",
        text: "Em casa ou na papelaria, com espiral, por exemplo.",
      },
      {
        title: "Leiam todo dia",
        text: "380 devocionais coloridos de 1 Pedro, um por página, escritos por Rayssa Pires.",
      },
    ],
    close: "Tudo pronto para pai e mãe lerem com o filho.",
  },
  why: {
    title: "Uma carta antiga para a família de hoje",
    text: "Pedro escreve sobre esperança, provações, amor e confiança em Deus. Assuntos que toda família vive.",
  },
  audience: {
    title: "Para vocês, se...",
    items: [
      "Querem conduzir o filho na Palavra dentro de casa.",
      "Querem que ele entenda o evangelho de verdade.",
      "Têm filhos a partir de 6 anos.",
      "São pai, mãe, avós ou responsáveis.",
    ],
  },
  bump: {
    title: bump
      ? `No checkout, adicione o Passatempo Cristão para Famílias por ${bump}`
      : "No checkout, adicione o Passatempo Cristão para Famílias",
    text: "100 atividades bíblicas: labirinto, 7 erros, ligue os pontos, código secreto, cruzadinha, caça-palavras, colorir e mais. Com gabarito.",
  },
  offer: {
    title: "Comecem hoje",
    items: [
      "E-book Devocional Family: 380 devocionais",
      "Orientações para os pais",
      "PDF para ler no celular ou tablet, ou imprimir",
      "Acesso imediato após a compra",
    ],
    optional: bump
      ? `Opcional no checkout: Passatempo Cristão para Famílias, ${bump}`
      : "Opcional no checkout: Passatempo Cristão para Famílias",
    note: "Menos que um lanche, por mais de um ano de devocionais.",
    cta: price
      ? `Quero o Devocional Family por ${price}`
      : "Quero o Devocional Family",
    guarantee: "Garantia de 7 dias.",
  },
  author: {
    title: "Escrito por Rayssa Pires",
    text: "Graduanda em Teologia, no 4º período. Escreveu o Devocional Family para ajudar as famílias a abrirem a Bíblia juntas, todos os dias.",
  },
  faq: [
    {
      q: "Para qual idade?",
      a: "A partir de 6 anos, lendo junto com os pais.",
    },
    {
      q: "É diferente de outros devocionais infantis?",
      a: "Sim. É mais profundo: perguntas e atividades ajudam seu filho a entender o evangelho e a pensar sobre a fé.",
    },
    {
      q: "Como recebo?",
      a: "Em PDF, com acesso imediato após a compra.",
    },
    {
      q: "O Passatempo está incluso?",
      a: bump
        ? `Não. É opcional no checkout, por ${bump}.`
        : "Não. É opcional no checkout.",
    },
    {
      q: "E se eu me arrepender?",
      a: "Garantia de 7 dias.",
    },
  ],
  finalCta: {
    title: "Ensine o evangelho para o seu filho com o material já pronto",
    text: "Comecem hoje, dentro de casa, com a voz de vocês.",
    cta: "Quero edificar meu filho em casa",
    after: ["Acesso imediato após a compra", "Garantia de 7 dias"],
  },
  guarantee: {
    title: "Compre com tranquilidade",
    text: "Se você se arrepender, tem 7 dias de garantia. A decisão fica sem risco para a sua família.",
  },
  floatingCta: {
    cta: "Quero o Devocional",
  },
  footer: {
    notice:
      "Texto bíblico de 1 Pedro extraído da Nova Versão Internacional (NVI)®. Copyright © 1993, 2000, 2011 by Biblica, Inc.® Usado com permissão da Biblica, Inc.® Todos os direitos reservados no mundo inteiro.",
  },
} as const;

export const devPages = [
  {
    src: "/images/dev-apresentacao.webp",
    alt: "Página de apresentação do Devocional Family.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/dev-nota.webp",
    alt: "Nota da autora Rayssa Pires.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/dev-como.webp",
    alt: "Página com o passo a passo de como fazer o devocional.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/dev-001.webp",
    alt: "Devocional 1, Uma carta para quem estava longe de casa, com o texto de 1 Pedro 1.1.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/dev-002.webp",
    alt: "Devocional 2, Nosso lar de verdade é o céu, com atividade para fazer junto.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/dev-003.webp",
    alt: "Devocional 3, Estrangeiro age diferente, com atividade para fazer junto.",
    width: 497,
    height: 662,
  },
] as const;

export const pasPages = [
  {
    src: "/images/pas-capa.webp",
    alt: "Capa do Passatempo Cristão para Famílias, de Rayssa Pires.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/pas-como.webp",
    alt: "Página de como usar o caderno de passatempos.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/pas-caca.webp",
    alt: "Atividade de caça-palavras Esperança viva, do Passatempo Cristão para Famílias.",
    width: 497,
    height: 662,
  },
  {
    src: "/images/pas-sequencia.webp",
    alt: "Atividade de sequência lógica Descubra o padrão, do Passatempo Cristão para Famílias.",
    width: 497,
    height: 662,
  },
] as const;
