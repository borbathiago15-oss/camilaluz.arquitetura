import { header } from '../partials/header.js'
import { footer } from '../partials/footer.js'
import { whatsappFlutuante } from '../partials/whatsapp.js'

/** Monta o documento completo. Toda página passa por aqui. */
export function base ({ site, meta, corpo, jsonLd = null }) {
  const url = site.dominio + (meta.rota === '/' ? '/' : meta.rota)
  const og = meta.og || '/assets/img/hero.webp'
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.titulo}</title>
<meta name="description" content="${meta.descricao}">
<meta name="author" content="${site.marca}">
<meta name="robots" content="index, follow">
<meta name="theme-color" content="#3C1C05">
<meta name="geo.region" content="BR-PB">
<meta name="geo.placename" content="${site.cidade}">
<link rel="canonical" href="${url}">
<meta property="og:site_name" content="${site.marca}">
<meta property="og:title" content="${meta.ogTitulo || meta.titulo}">
<meta property="og:description" content="${meta.descricao}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="pt_BR">
<meta property="og:image" content="${site.dominio}${og}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/marca/monograma-cobre.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/site.css">
${jsonLd ? `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n</script>` : ''}
</head>
<body class="bg-cream${meta.wa ? ' tem-barra' : ''}">
<a href="#conteudo" class="pular">Pular para o conteúdo</a>
<div id="progress" aria-hidden="true"></div>
${header(site, meta.rota)}
<main id="conteudo">
${corpo}
</main>
${footer(site)}
${whatsappFlutuante(site, meta.wa)}
<script src="/assets/js/site.js" defer></script>
</body>
</html>`
}
