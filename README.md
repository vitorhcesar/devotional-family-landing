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

O build também pré-renderiza a página: o HTML de `dist/index.html` já traz o conteúdo, e o JavaScript só hidrata. O script fica em `scripts/prerender.mjs` e o ponto de entrada do servidor em `src/entry-server.tsx`.

## Configuração

Os preços e o link de compra ficam em `src/config.ts`:

- `CHECKOUT_URL`: checkout dedicado da loja. Os botões acrescentam `utm_*`, `fbclid` e `gclid` da página.
- `PRICE_FROM`: preço âncora. Hoje, `67`.
- `PRICE`: preço de venda. Hoje, `27`. Use `null` para ocultar.
- `BUMP_PRICE`: order bump do Passatempo Cristão para Famílias. Hoje, `17`.

Os textos da página ficam em `src/content/landing.ts`.

## Compra

Os botões apontam para `https://loja.vitorhcesar.com.br/c/cmxobgcga000008jsbunj9ldy`. Sem JavaScript esse é o endereço. Com JavaScript, a visita acrescenta `utm_*`, `fbclid` e `gclid`.

`/checkout` redireciona para o mesmo endereço e leva a query junto. O `vercel.json` também reescreve os outros caminhos para `index.html`.
