# Marca

> Identidade aprovada. Paleta e logotipo **não mudam** sem autorização expressa.

## Paleta

| Cor | Hex | Uso |
|---|---|---|
| Bege claro | `#FFF3E5` | fundo principal |
| Bege quente | `#F7EDDF` | fundo de seções alternadas |
| Bege areia | `#D8C1AD` | bordas, linhas, detalhes |
| Terracota | `#9E7758` | destaques, links, numeração |
| Marrom café | `#8A725F` | texto secundário |
| Marrom profundo | `#3C1C05` | texto principal, fundos escuros |
| Verde musgo | `#5C6B4F` | cor complementar, blocos de chamada |
| Tinta | `#2A1606` | corpo de texto |

Definidas em `tailwind.config.js`. Use sempre pelo nome (`text-terracotta`),
nunca pelo hex solto no HTML.

## Tipografia

- **Cormorant Garamond** — títulos, números e citações
- **Inter** — corpo de texto, navegação e botões

A escala está em `src/css/input.css` nas classes `.t-display`, `.t-h2`,
`.t-h3`, `.t-lead`, `.t-body` e `.t-small`. Use essas classes em vez de
definir tamanhos avulsos — é o que mantém a página coerente.

## Logotipo

Em `public/assets/img/marca/`:

| Arquivo | Quando usar |
|---|---|
| `monograma-cobre.webp` | menu sobre fundo claro, favicon, marca d'água |
| `monograma-claro.webp` | menu sobre foto ou fundo escuro |
| `monograma-claro-g.webp` | bloco verde de chamada |
| `lockup-vertical-cobre.webp` | menu lateral do celular |
| `lockup-vertical-claro.webp` | rodapé |

**Duas regras que já foram quebradas antes:**

1. O monograma tem proporção **1,42 : 1** — não é quadrado.
   Use sempre `h-X w-auto`, nunca `w-9 h-9`, senão ele deforma.
2. Em fundo escuro, use a versão **clara**. O cobre original perde a
   linha "ARQUITETURA & INTERIORES", que simplesmente desaparece no marrom.

## Movimento

O site tem uma camada de animação construída à mão em `src/js/site.js`:
parallax, cortina sobre as imagens, títulos palavra a palavra, contadores
e o comparador antes/depois.

Tudo desliga sob `prefers-reduced-motion`. Qualquer elemento que comece
invisível precisa de mais de um gatilho para aparecer —
`requestAnimationFrame` não roda em aba de segundo plano, e já derrubou o
hero inteiro uma vez.
