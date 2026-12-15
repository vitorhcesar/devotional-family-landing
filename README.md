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

- `enabled` sai ligado. `VITE_EMBED_CHECKOUT=false` desliga e `/checkout` volta para `/#comprar`.
- Os botões vão para `/checkout`, preservando `utm_*`, `fbclid` e `gclid`.
- `url` aponta para `https://loja.vitorhcesar.com.br/embed/checkout/cmxobgcga000008jsbunj9ldy`. `VITE_EMBED_CHECKOUT_URL` substitui a constante quando estiver preenchida.
- O iframe ocupa a área abaixo do header. A `src` recebe `utm_*`, `fbclid` e `gclid`. `allow` inclui `payment` e `clipboard-write`. Mensagens `vhstore:resize` e `vhstore:purchase` só valem se a origem for `https://loja.vitorhcesar.com.br` e a janela for a do iframe.
- Sem URL válida, ou sem `vhstore:resize` em 12 segundos, o link "Abrir o pagamento em outra página" aponta para `https://loja.vitorhcesar.com.br/checkout?produto=cmxobgcga000008jsbunj9ldy`.
- A Vercel reescreve caminhos desconhecidos para `index.html`, então atualizar `/checkout` não devolve 404.
