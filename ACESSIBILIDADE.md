# MARGINAUARA — Acessibilidade visual (daltonismo)

Botão discreto (ícone de olho, canto inferior direito, todas as páginas da loja) abre um painel com **Versão original · Protanopia · Deuteranopia · Tritanopia · Alto contraste**. A escolha é aplicada na hora e fica salva no aparelho (`localStorage`).

## O que foi estudado
- **Tipos de daltonismo:** protanopia/protanomalia (cones L ausentes/deslocados, vermelho perde luminosidade e se confunde com marrom/verde-oliva), deuteranopia/deuteranomalia (cones M, o mais comum, confusão vermelho↔verde), tritanopia/tritanomalia (cones S, confusão azul↔verde e amarelo↔rosa), acromatopsia (só luminância). As formas "-nomalia" são versões parciais das "-opia": as adaptações para a opia as cobrem, com folga. Acromatopsia é coberta pelo **Alto contraste**, que se apoia em luminância (preto/branco/amarelo claro) e não em matiz.
- **WCAG 2.2:** 1.4.1 (cor não é o único meio), 1.4.3 (texto 4,5:1; grande 3:1), 1.4.11 (componentes e foco 3:1), 2.4.7/2.4.11 (foco visível), 2.1.1 (teclado), 4.1.2 (nome/papel/estado).
- **Simulação:** matrizes de Machado, Oliveira e Fernandes (2009) em RGB linear, severidade 1.0; contraste calculado sobre a luminância simulada e distância ΔE (CIE Lab).

## Diagnóstico da identidade
Preto + branco + vermelho #ff1014 + grafismos. O vermelho original dá **3,24:1** sobre o preto para protanopes (reprova texto e a borda de componentes). O vermelho é o único acento; por isso a adaptação troca *só o acento* e mantém todo o resto (tipografia, grafismos, layout, fotos).

## Paletas (contraste simulado para o respectivo tipo)
| Tema | Acento | Acento/preto (simulado) | Deep p/ fundo claro | Racional |
|---|---|---|---|---|
| Original | #ff1014 | 3,24 (protan) | #b30b0e | identidade padrão, **não alterada** |
| Protanopia | #ff8a1f | **6,99** | #9c4300 (7,2) | laranja claro: o vermelho "apagado" ganha luminância mantendo a família quente |
| Deuteranopia | #ff6b4a | **8,24** | #a8300f (5,4) | coral: afasta de verde/oliva e cinza; muito luminoso |
| Tritanopia | #ff4d5e | **5,26** | #b0102a (5,8) | vermelho rosado; evita pares azul/amarelo |
| Alto contraste | #ffe600 | **15,9** | #000 | preto puro/branco puro/amarelo; bordas 2 px, grafismos decorativos a 35–50% |

Sobre o acento, o texto passa a ser **preto** (≥ 7:1) em vez de branco (o branco sobre vermelho original dá 3,9:1).

## Como funciona
- `js/a11y.js` coloca `data-vision="…"` no `<html>`; um mini-script no `<head>` aplica o tema salvo antes da pintura (sem flash).
- `css/a11y.css` só redefine variáveis (`--red`, `--red-deep`, `--red-rgb`, `--grey`…) e alguns poucos overrides sob `html[data-vision]`. **Não há filtro de tela.** Sem `data-vision`, nenhuma regra do arquivo se aplica: o padrão fica idêntico.
- `style.css`: os `rgba(255,16,20,x)` viraram `rgb(var(--red-rgb,255 16 20) / x)` (mesmo resultado no padrão); o spray do hero lê `--red-rgb` e reage ao evento `a11y:change`.
- Fotos, artes da revista e arquivos do logo **não** são alterados; o logo ganha apenas um halo claro fino nos temas para separar do fundo.
- Painel: `role="dialog"`, grupo `radiogroup`, setas trocam de opção, Esc fecha e devolve o foco, anúncio por `aria-live`, alvo de 44 px, respeita `prefers-reduced-motion`.

## Critérios atendidos
- Texto × fundo ≥ 4,5:1 (3:1 para texto grande) em todos os temas — auditoria automática de todo texto renderizado: 0 falhas nos 4 temas adaptados (restam apenas textos contornados decorativos, `aria-hidden`).
- Links do menu/rodapé/texto: **sublinhados** nos temas (não dependem só de cor); botão principal com contorno interno extra; botão ≠ link por forma e peso.
- Estados de foco: anel duplo branco+preto (visível sobre claro, escuro e destaque).
- Navegação por teclado completa; layout sem rolagem horizontal em 1440 e 390 px.

## Observações
- No tema **original**, texto branco sobre vermelho dá 3,9:1 (abaixo de AA). Foi mantido de propósito, pois a versão original não pode ser mexida; os temas corrigem.
- `leitor.html` (leitor da revista) tem CSS próprio e não entra nos temas.
- Recomendado validar com pessoas daltônicas reais; simuladores são aproximações.
