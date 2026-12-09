# MARGINAUARA — site

Estático (HTML + CSS + JS puro, sem build). Basta dar duplo clique em `index.html` (precisa de internet só para as fontes do Google).

## Estrutura
- `index.html` — Home (hero 3D), A revista, Galeria, Universo, Compre, rodapé.
- `css/style.css` — tokens (`:root`), componentes, revista 3D (final do arquivo), responsivo.
- `js/main.js` — navegação, revelações, parallax sutil, lightbox, revista 3D (CSS 3D).
- `js/config.js` — **loja**: `checkoutUrl` e `price`.
- `assets/` — logotipo (PNG transparente vetorizado do original), mockups reais, `capa-frontal.jpg` (recorte da capa do mockup de parede).

## O que falta configurar
1. **Pagamento**: colar o link em `js/config.js` (`checkoutUrl`). Vazio = botão desativado, sem simular compra.
2. **Preço** em `js/config.js`.
3. **Fonte oficial**: nenhum arquivo de fonte foi enviado. Coloque `assets/fonts/marginauara.woff2` e ela é usada automaticamente (`--font-brand`). Hoje: Archivo + IBM Plex Mono.
4. **Artistas / textos oficiais**: ver comentários em `index.html`.
5. **Contracapa plana**: não existe arte plana enviada; a contracapa do 3D é papel preto liso. Envie o PDF/arte da contracapa para aplicá-la (`.mag__back`).

## Camada 2 (direção de arte urbana)
- Intro com logotipo, cursor personalizado (só mouse), botões com tinta, títulos palavra a palavra, faixa em movimento, pingos de tinta, galeria assimétrica, pôster "Quem escreve a cidade", parallax no mouse e no scroll.
- Botão de contato: `CONTACT.url` em `js/config.js` (WhatsApp, e-mail, Instagram).
- Com "reduzir movimento" ligado no sistema, intro, ticker, pingos e animações ficam estáticos.


---
## Atualização — loja funcional (Mercado Pago)

**Como funciona:** o botão "Comprar revista" leva a `checkout.html?qty=N` (produto, quantidade, valor unitário, total, dados e entrega, forma de pagamento). O formulário envia o pedido para `POST /api/checkout` (arquivo `server/checkout.js`), que cria a preferência no **Mercado Pago (Checkout Pro)** e devolve o endereço de pagamento. O **valor cobrado é calculado no servidor** (`UNIT_PRICE`, R$ 49,90) — o navegador não define preço. Nada é marcado como pago sem confirmação: o status só é aceito via webhook, consultado na API do Mercado Pago.

**O que falta para vender de verdade (depende de você):**
1. Conta Mercado Pago com credencial de produção → variável **`MP_ACCESS_TOKEN`** (Seu negócio → Configurações → Credenciais). Com credencial de teste (`TEST-...`) o fluxo roda em sandbox.
2. Hospedagem com **Node 18+** (Render, Railway, Fly, VPS...). Comando: `MP_ACCESS_TOKEN=... SITE_URL=https://seu-dominio.com node server.js`.
3. Variável **`SITE_URL`** (endereço público, com https) — usada nos retornos e no webhook (`/api/webhook`; cadastre-o em Mercado Pago → Webhooks → evento "Pagamentos").
4. Onde registrar os pedidos aprovados: em `server/checkout.js`, função `handleWebhook` (marcado com ">>> AQUI") — hoje só grava no log do servidor. Ligue a planilha, banco ou e-mail que preferir.
5. **Frete:** o valor mostrado é só o da revista; não há frete definido no projeto.
6. **Papel:** não há especificação registrada nos arquivos. Preencha `SHOP.paper` em `js/config.js` e a linha "Papel" aparece sozinha.
7. Contato: `CONTACT.url` em `js/config.js` (WhatsApp ou e-mail); vazio = botão oculto.

Abrindo só o `index.html` (duplo clique) o site funciona, mas o checkout precisa do servidor: sem ele a página avisa o que falta, sem fingir pedido.

## Revista virtual (leitor.html)

- A seção "A rua apaga. A revista guarda." leva ao leitor: clique na capa → a capa se abre e a página escurece até `leitor.html`.
- O leitor mostra só 4 páginas da revista, em 2 composições lado a lado: Raiz (páginas 14–15 do original) e Folharal (páginas 20–21). Elas estão em `assets/revista/` (p-14, p-15, p-20, p-21), sem alterações; `p-01.jpg` é a capa usada só na entrada da seção.
- Motor próprio de virar páginas: 2 páginas abertas no computador/iPad deitado, 1 por vez no celular. Virar por clique nas laterais, arrastar, deslizar o dedo, setas do teclado, campo "ir para a página" e barra de progresso. Zoom proporcional (botões, pinça, duplo toque, Ctrl + roda) e tela cheia (oculta onde o navegador não oferece).
- Não há opção de baixar o PDF. Para trocar as páginas, edite a lista `PAGES` no início de `js/reader.js` (mantenha pares: esquerda/direita) e o número no `leitor.html`.
- Ícone do site: `favicon.ico`, `favicon-16/32.png`, `apple-touch-icon.png`, `icon-192/512.png` e `site.webmanifest`; o mesmo símbolo (`assets/icone.png`) aparece na tela de abertura.
- Tudo usa caminhos relativos: funciona na Netlify (arrastar a pasta) sem configuração.

## Acessibilidade visual
Botão de olho (canto inferior direito) com 5 esquemas de cor. Arquivos: `css/a11y.css`, `js/a11y.js`. Detalhes em `ACESSIBILIDADE.md`.
