# Devocional Family

Landing page do e-book Devocional Family, de Rayssa Pires.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

A Vercel detecta o Vite. O resultado fica na pasta `dist`.

## Configuração

Os preços e o link de compra ficam em `src/config.ts`:

- `CHECKOUT_URL`: endereço do checkout. O valor inicial é `#comprar`.
- `PRICE_FROM`: preço âncora. Hoje, `67`.
- `PRICE`: preço de venda. Hoje, `27`. Use `null` para ocultar.
- `BUMP_PRICE`: order bump do Passatempo Cristão para Famílias. Hoje, `17`.

Os textos da página ficam em `src/content/landing.ts`.
