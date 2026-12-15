# Devocional Family

Landing page do e-book Devocional Family, de Rayssa Pires.

## Desenvolvimento

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
```

A Vercel detecta o Vite. O resultado fica na pasta `dist`.

## Configuração

Os preços e o link de compra ficam em `src/config.ts`:

- `CHECKOUT_URL`: endereço do checkout. O valor inicial é `#comprar`.
- `PRICE_FROM`: preço âncora. Hoje, `67`.
- `PRICE`: preço de venda. Hoje, `27`. Use `null` para ocultar.
- `BUMP_PRICE`: order bump do Passatempo Cristão para Famílias. Hoje, `17`.

Os textos da página ficam em `src/content/landing.ts`.

## Checkout em /checkout

`embedCheckout` em `src/config.ts` prepara o pagamento em tela cheia.

- `enabled` sai desligado. Os botões continuam em `CHECKOUT_URL`.
- Nos previews da Vercel, `VITE_EMBED_CHECKOUT=true` leva os botões para `/checkout`, preservando `utm_*`, `fbclid` e `gclid`.
- `url` aponta para `https://loja.vitorhcesar.com.br/embed/checkout/cmxobgcga000008jsbunj9ldy`. `VITE_EMBED_CHECKOUT_URL` substitui a constante quando estiver preenchida.
- O iframe ocupa a área abaixo do header. A `src` recebe só `utm_*`. `allow` inclui `payment` e `clipboard-write`. Mensagens `vhstore:resize` e `vhstore:purchase` só valem se a origem for `https://loja.vitorhcesar.com.br` e a janela for a do iframe.
- A Vercel reescreve caminhos desconhecidos para `index.html`, então atualizar `/checkout` não devolve 404.
