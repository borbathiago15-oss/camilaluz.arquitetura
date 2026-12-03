# Como adicionar um projeto ao portfólio

É o processo mais frequente do site. São três passos e nenhum deles mexe em HTML.

---

## 1. Coloque as fotos na pasta certa

Salve as imagens em `public/assets/img/projetos/` seguindo o padrão de nome:

```
public/assets/img/projetos/residencial-07.webp
public/assets/img/projetos/corporativo-08.webp
public/assets/img/projetos/airbnb-06.webp
```

**Formato:** `.webp`, até cerca de 1200px no lado maior.
Para converter e redimensionar de uma vez:

```bash
# uma imagem
npx @squoosh/cli --resize '{"width":1200}' --webp '{"quality":78}' foto.jpg

# a pasta inteira
for f in *.jpg; do npx @squoosh/cli --resize '{"width":1200}' --webp '{"quality":78}' "$f"; done
```

Se preferir, qualquer conversor online serve. O que importa é: **webp, 1200px, abaixo de 150 KB.**

---

## 2. Descreva o projeto em `src/data/projetos.json`

Acrescente um bloco novo ao final da lista, antes do `]`:

```json
{
  "titulo": "Apartamento Cabo Branco",
  "categoria": "residencial",
  "local": "João Pessoa",
  "ano": 2026,
  "descricao": "Reforma completa com integração da sala e varanda, em paleta neutra.",
  "imagens": [
    "/assets/img/projetos/residencial-07.webp",
    "/assets/img/projetos/residencial-08.webp"
  ]
}
```

**Atenção aos detalhes:**

| Campo | Regra |
|---|---|
| `categoria` | só `residencial`, `corporativo` ou `airbnb` |
| `imagens` | a **primeira** é a capa do card; o resto abre na galeria |
| caminho | começa com `/assets/`, não com `public/` |
| vírgula | todo bloco precisa de vírgula entre eles, mas **não** depois do último |

---

## 3. Publique

```bash
npm run build          # confere se não quebrou nada
git add .
git commit -m "Adiciona projeto Apartamento Cabo Branco"
git push
```

A Vercel detecta o push, roda o build e publica em cerca de um minuto.
O projeto aparece sozinho em `/projetos`, no filtro da categoria e na home
quando estiver entre os primeiros.

---

## Criar uma categoria nova

Se um dia houver uma frente além de residencial, corporativo e airbnb:

1. Use a `categoria` nova no `projetos.json`.
2. Abra `src/templates/pages/projetos.js` e acrescente o rótulo em `ROTULO`:

```js
const ROTULO = {
  residencial: 'Residencial',
  corporativo: 'Corporativo',
  airbnb: 'Airbnb · Investimento',
  comercial: 'Comercial'      // ← novo
}
```

O filtro e a seção aparecem automaticamente.

---

## Se algo der errado

| Sintoma | Causa provável |
|---|---|
| `npm run build` falha com `JSON` | vírgula sobrando ou faltando no `projetos.json` |
| Projeto não aparece | `categoria` escrita diferente das três aceitas |
| Imagem quebrada | caminho começou com `public/` em vez de `/assets/` |
| Build passa mas a Vercel falha | veja os logs em vercel.com → projeto → Deployments |

Para checar o JSON antes de commitar:

```bash
node -e "JSON.parse(require('fs').readFileSync('src/data/projetos.json'));console.log('JSON ok')"
```
