# Como editar o conteúdo

Todo texto do site sai de `src/data/`. Nenhuma edição de conteúdo exige mexer em HTML.

---

## Regra de escrita: sem travessão

Em texto que o cliente lê (página, título, descrição, texto alternativo de foto,
pergunta frequente, mensagem de WhatsApp), não use travessão, meia-risca nem
hífen solto como pontuação. Use vírgula, dois pontos, ponto e vírgula,
parênteses ou uma nova frase. Hífen de palavra composta continua normal.

## `site.json` — marca e contato

Telefone, Instagram, cidade e os três números do topo da home.

```json
"contato": {
  "whatsapp": "5579998298323",          // só dígitos, com 55 na frente
  "whatsappExibicao": "(79) 99829-8323" // como aparece na tela
}
```

> Ao trocar o número, atualize também o destino de `/wpp` em `vercel.json` —
> é ele que o QR Code do cartão impresso usa.

Os números da home:

```json
"numeros": [
  { "valor": 200, "prefixo": "+", "sufixo": "", "rotulo": "Projetos entregues" }
]
```

O site anima a contagem de 0 até `valor` quando a seção entra na tela.

---

## `servicos.json` — as soluções

Cada serviço tem dois modos:

- `"pagina": true` → ganha **página própria** em `/solucoes/<slug>`, precisa de
  `paraQuem`, `resolve`, `seoTitle` e `seoDesc`.
- `"pagina": false` → aparece só como card na home e em `/solucoes`.

`"destaque": true` coloca o serviço entre os seis em evidência na home — com
foto e card grande. Os demais aparecem como card de texto com link para o contato.

Para promover um serviço a página própria, mude `pagina` para `true` e
preencha os campos de SEO. A página passa a existir no próximo build,
e entra no `sitemap.xml` sozinha.

---

## `depoimentos.json` — o que os clientes disseram

```json
{
  "perfil": "Cliente corporativo",
  "papel": "Escritório",
  "trecho": "O trecho curto que aparece no card.",
  "completo": ["Parágrafo 1.", "Parágrafo 2."]
}
```

`trecho` é o resumo visível; `completo` abre no "Ler completo".
**Sem identificação:** não publique nome de cliente nem de empresa, em nenhum
campo nem dentro do texto. Se o trecho citar um nome, substitua por uma
indicação entre colchetes, como `[da empresa]`. Os depoimentos não entram nos
dados estruturados (JSON-LD).

**Nunca escreva um depoimento que o cliente não disse.**
Use as palavras dele, cortando se precisar — sem reescrever.

---

## `metodo.json` — as etapas do atendimento

As cinco etapas da jornada e o bloco de acompanhamento digital.
Cada etapa tem `o_que` (o que acontece) e `voce_ganha` (o benefício para o cliente).

O campo `nota` reforça que nem todo serviço passa por todas as etapas —
mantenha esse recado, ele evita expectativa errada.

---

## Textos que estão no template, não no JSON

Alguns textos autorais vivem direto no template, porque são estruturais:

| Texto | Arquivo |
|---|---|
| Título e subtítulo do hero da home | `src/templates/pages/index.js` |
| Cards "Em que momento está o seu imóvel?" | `src/templates/pages/index.js` (listas `INTENCOES` e `OUTRAS`) |
| Texto do "Sobre" | `src/templates/pages/sobre.js` |
| Bloco "O que custa caro não é o projeto" | `src/templates/pages/sobre.js` |
| Chamada final (CTA verde) | `src/templates/partials/blocos.js` |

São textos em português dentro de aspas — dá para editar sem saber programar,
desde que você não apague as crases, chaves ou tags em volta.


---

## `formatos.json` — como podemos trabalhar juntos

Os quatro formatos de contratação que aparecem na home e em `/como-trabalhamos`.
Cada item tem `n` (número), `titulo`, `quando` (a linha curta em caixa alta),
`texto` e `exemplos` (as etiquetas).

A ordem do arquivo é a ordem na tela: do serviço mais pontual ao mais completo.

---

## `metodo.json` → bloco `gestao` — o diferencial

- `controles` — os sete controles de gestão. São os cartões do bloco escuro.
- `evidencias` — as fotos reais de obra que provam o acompanhamento. Trocar aqui
  troca as imagens; os arquivos ficam em `public/assets/img/obra/`. Só entra
  material real e autorizado pelo cliente da obra.
- `painel` — o **modelo ilustrativo** de acompanhamento mostrado em
  `/como-trabalhamos`. Nunca coloque dado real de cliente aqui: nomes, endereços
  ou valores de projetos existentes. O aviso embaixo do título deixa claro
  que é um exemplo — mantenha-o.

---

## `formulario.json` — as opções do formulário de contato

Cinco listas simples. Mexer aqui muda os campos de seleção de `/contato`
e, por consequência, a mensagem que chega no WhatsApp.

- `formatos` — o campo "Como podemos ajudar?"
- `necessidades` — o campo "O que você precisa?"
- `tiposImovel`, `situacoes`, `origens` — os campos opcionais do imóvel.

Nada é armazenado: o formulário só monta o texto e abre o WhatsApp.
