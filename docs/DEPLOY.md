# Deploy e domínio

## Como funciona

```
git push → GitHub → Vercel detecta → npm run build → publica
```

Não há passo manual. A branch `main` é a produção.

- **Projeto Vercel:** `camila-luz-arquitetura` (time `camila-luz-site`)
- **Domínio:** `www.camilaluzarquitetura.com.br`
- **Build:** `npm run build` · **Saída:** `dist`

A raiz sem `www` redireciona 308 para `www`. Por isso todo canonical,
`og:url` e URL do sitemap usam **www** — apontar para a versão sem www
mandaria o Google para um endereço que redireciona.

## Testar antes de publicar

```bash
npm run serve     # http://localhost:4000
```

Confira em desktop e celular. Vale checar:
rolagem horizontal, imagens carregando, menu do celular,
formulário abrindo o WhatsApp e os links internos.

## Pré-visualizar sem publicar

Todo push numa branch que não seja `main` gera uma URL de preview:

```bash
git checkout -b ajuste-portfolio
git push -u origin ajuste-portfolio
```

A Vercel comenta a URL de preview. Só o merge em `main` vai ao ar.

## Se um deploy der errado

Em vercel.com → projeto → **Deployments**, cada deploy anterior tem
**"Promote to Production"**. A reversão leva segundos e não depende de
refazer o build.

## Rotas e cache (`vercel.json`)

- `/wpp` → WhatsApp com mensagem pronta (destino do QR Code impresso)
- `/index.html` → `/` (301)
- `/servicos` → `/solucoes` (301)
- `/assets/*` com cache de um ano

Ao mudar uma imagem, troque o nome do arquivo ou o cache antigo continua
sendo servido por até um ano.


---

## Cache dos arquivos estáticos

`/assets/*` é servido com `max-age=31536000, immutable`. Isso só é seguro
porque `hash.mjs` coloca o hash do conteúdo no nome do CSS e do JS a cada
build — `site.de012ab0.css`, por exemplo. Mudou o arquivo, muda o nome,
e o navegador busca a versão nova.

**Nunca tire o `node hash.mjs` do script de build.** Sem ele, quem já
visitou o site recebe HTML novo com CSS de até um ano atrás, e o layout
quebra só para esses visitantes — quem chega pela primeira vez não vê
problema nenhum, o que torna a falha difícil de perceber.
