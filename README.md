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

## Checkout embutido

`embedCheckout` em `src/config.ts` prepara o pagamento na própria página.

- `enabled` sai desligado. Os botões continuam em `CHECKOUT_URL`.
- Nos previews da Vercel, `VITE_EMBED_CHECKOUT=true` liga a área. `false` desliga mesmo no preview.
- `url` fica vazia até a loja publicar o embed. Enquanto isso, a área mostra um esqueleto. `VITE_EMBED_CHECKOUT_URL` substitui a constante quando estiver preenchida.
- O clique leva ao pagamento ao lado da oferta no desktop e em tela cheia no celular.
- A URL do iframe recebe `utm_*`, `fbclid`, `gclid`, os cookies `_fbp` e `_fbc`, `referrer` e `landing_url`.
