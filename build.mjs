/* ===================================================================
   Gerador estático do site Camila Luz Arquitetura.
   Lê os dados de src/data/*.json, aplica os templates e escreve dist/.
   Rode com: npm run build
   =================================================================== */
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { base } from './src/templates/layout/base.js'

/* fileURLToPath e não .pathname: um caminho com espaços chega como %20 e quebra a leitura */
const raiz = dirname(fileURLToPath(import.meta.url))
const dados = n => JSON.parse(readFileSync(join(raiz, 'src/data', n + '.json'), 'utf8'))

const site = dados('site')
const servicos = dados('servicos')
const projetos = dados('projetos')
const depoimentos = dados('depoimentos')
const metodo = dados('metodo')
const formatos = dados('formatos')
const formulario = dados('formulario')
const publicadas = dados('paginas-locais').filter(p => p.publicado)
const ctx = { site, servicos, projetos, depoimentos, metodo, formatos, formulario, paginasLocais: publicadas }

const DIST = join(raiz, 'dist')
rmSync(DIST, { recursive: true, force: true })
mkdirSync(DIST, { recursive: true })

const escrever = (rota, html) => {
  const destino = rota === '/' ? join(DIST, 'index.html') : join(DIST, rota.replace(/^\//, ''), 'index.html')
  mkdirSync(dirname(destino), { recursive: true })
  writeFileSync(destino, html, 'utf8')
  return destino
}

/* ---------- JSON-LD do negócio, presente na home ---------- */
const negocio = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.dominio}/#negocio`,
  name: site.marca,
  description: `${site.posicionamento} em ${site.regiao}.`,
  url: site.dominio,
  telephone: '+' + site.contato.whatsapp,
  image: site.dominio + '/assets/img/hero.webp',
  address: { '@type': 'PostalAddress', addressLocality: site.cidade, addressRegion: site.estado, addressCountry: 'BR' },
  areaServed: site.cidadesAtendidas.map(name => ({ '@type': 'City', name })),
  sameAs: [site.contato.instagramUrl],
  makesOffer: servicos.map(s => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.nome, description: s.resumo }
  })),
  review: depoimentos.map(d => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: d.nome },
    reviewBody: d.trecho
  }))
}

/* ---------- páginas fixas ---------- */
const paginas = ['index', 'solucoes', 'como-trabalhamos', 'projetos', 'sobre', 'contato']
const rotas = []

for (const nome of paginas) {
  const mod = await import(`./src/templates/pages/${nome}.js`)
  const html = base({
    site,
    meta: mod.meta,
    corpo: mod.render(ctx),
    jsonLd: nome === 'index' ? negocio : null
  })
  escrever(mod.meta.rota, html)
  rotas.push({ rota: mod.meta.rota, prioridade: nome === 'index' ? '1.0' : '0.8' })
  console.log(`  ✓ ${mod.meta.rota.padEnd(22)} ${(html.length / 1024).toFixed(0).padStart(4)} KB`)
}

/* ---------- uma página por serviço destacado ---------- */
const svc = await import('./src/templates/pages/servico.js')
for (const s of servicos.filter(x => x.pagina)) {
  const outros = servicos.filter(x => x.slug !== s.slug).slice(0, 3)
  const html = base({
    site,
    meta: svc.metaDe(s, site),
    corpo: svc.render({ site, servico: s, outros, depoimentos, paginasLocais: publicadas }),
    jsonLd: svc.jsonLdDe(s, site)
  })
  escrever(`/solucoes/${s.slug}`, html)
  rotas.push({ rota: `/solucoes/${s.slug}`, prioridade: '0.9' })
  console.log(`  ✓ /solucoes/${s.slug.padEnd(29 - 10)} ${(html.length / 1024).toFixed(0).padStart(4)} KB`)
}

/* ---------- páginas de serviço por intenção de busca ---------- */
const local = await import('./src/templates/pages/local.js')
for (const p of publicadas) {
  local.validar(p)
  const v = p.visual
  if (v.tipo === 'foto-camila') {
    if (existsSync(join(raiz, 'public', v.arquivo))) {
      if (!v.alt) throw new Error(`paginas-locais.json: "${p.slug}" já tem a foto ${v.arquivo}, mas falta o "alt" descrevendo a imagem`)
      v.src = v.arquivo
    } else if (process.env.VERCEL_ENV === 'production') {
      throw new Error(`Publicação bloqueada: falta a foto real ${v.arquivo} (página /${p.slug})`)
    } else {
      console.warn(`  ! foto pendente: public${v.arquivo}`)
    }
  }
  const html = base({
    site,
    meta: local.metaDe(p, site),
    corpo: local.render({ site, pagina: p, outras: publicadas.filter(x => x.slug !== p.slug) }),
    jsonLd: local.jsonLdDe(p, site)
  })
  escrever(`/${p.slug}`, html)
  rotas.push({ rota: `/${p.slug}`, prioridade: '0.9' })
  console.log(`  ✓ /${p.slug}  ${(html.length / 1024).toFixed(0)} KB`)
}

/* ---------- estáticos ---------- */
cpSync(join(raiz, 'public'), DIST, { recursive: true })
mkdirSync(join(DIST, 'assets/js'), { recursive: true })
cpSync(join(raiz, 'src/js/site.js'), join(DIST, 'assets/js/site.js'))

/* ---------- robots e sitemap ---------- */
const hoje = new Date().toISOString().slice(0, 10)
writeFileSync(join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${site.dominio}/sitemap.xml\n`)
writeFileSync(join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  rotas.map(r => `  <url>\n    <loc>${site.dominio}${r.rota === '/' ? '/' : r.rota}</loc>\n    <lastmod>${hoje}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${r.prioridade}</priority>\n  </url>`).join('\n') +
  `\n</urlset>\n`)

if (site.verificacaoGoogle) {
  writeFileSync(join(DIST, site.verificacaoGoogle), `google-site-verification: ${site.verificacaoGoogle}`)
}

console.log(`\n  ${rotas.length} páginas · sitemap com ${rotas.length} URLs · dist/ pronto`)
