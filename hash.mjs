/* ===================================================================
   Põe o hash do conteúdo no nome do CSS e do JS.

   Os dois são servidos com cache de um ano e immutable. Com nome fixo,
   quem já visitou o site continua usando a versão antiga por um ano —
   HTML novo com CSS velho, que foi exatamente o que quebrou o layout
   depois do último deploy. Com o hash no nome, cada build gera uma URL
   nova e o cache longo passa a ser seguro.

   Roda depois do Tailwind: node build.mjs && npm run css && node hash.mjs
   =================================================================== */
import { readFileSync, writeFileSync, renameSync, readdirSync, statSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = dirname(fileURLToPath(import.meta.url))
const DIST = join(raiz, 'dist')

const hash = buf => createHash('sha256').update(buf).digest('hex').slice(0, 8)

const alvos = [
  { de: 'assets/css/site.css', ext: 'css' },
  { de: 'assets/js/site.js', ext: 'js' }
]

const trocas = []
for (const { de, ext } of alvos) {
  const caminho = join(DIST, de)
  const conteudo = readFileSync(caminho)
  const h = hash(conteudo)
  const para = de.replace(new RegExp(`\\.${ext}$`), `.${h}.${ext}`)
  renameSync(caminho, join(DIST, para))
  trocas.push([`/${de}`, `/${para}`])
  console.log(`  ✓ ${de}  ->  ${para}`)
}

/* reescreve as referências em todo HTML gerado */
const htmls = []
const varrer = dir => {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome)
    if (statSync(p).isDirectory()) varrer(p)
    else if (nome.endsWith('.html')) htmls.push(p)
  }
}
varrer(DIST)

let total = 0
for (const arquivo of htmls) {
  let t = readFileSync(arquivo, 'utf8')
  let mudou = false
  for (const [de, para] of trocas) {
    if (t.includes(de)) { t = t.split(de).join(para); mudou = true; total++ }
  }
  if (mudou) writeFileSync(arquivo, t, 'utf8')
}
console.log(`  ✓ ${htmls.length} páginas atualizadas, ${total} referências trocadas`)
