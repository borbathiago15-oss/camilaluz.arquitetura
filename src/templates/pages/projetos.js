import { heroInterno, ctaFinal, cabecalhoSecao, gradeDepoimentos } from '../partials/blocos.js'

export const meta = {
  rota: '/projetos',
  titulo: 'Projetos | Portfólio de Arquitetura e Interiores em João Pessoa — Camila Luz',
  descricao: 'Portfólio de projetos residenciais, corporativos e de investimento entregues em João Pessoa pela arquiteta Camila Luz.',
  og: '/assets/img/projetos/corporativo-03.webp'
}

const ROTULO = { residencial: 'Residencial', corporativo: 'Corporativo', airbnb: 'Airbnb · Investimento' }

export function render ({ site, projetos, depoimentos }) {
  const cats = [...new Set(projetos.map(p => p.categoria))]
  return `
${heroInterno({
  olho: 'Projetos',
  titulo: 'Trabalhos entregues em João Pessoa.',
  lead: 'Residenciais, corporativos e imóveis de investimento. Clique em qualquer imagem para ampliar.',
  imagem: '/assets/img/projetos/corporativo-03.webp'
})}

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 reveal">
      <div class="max-w-2xl">
        <p class="eyebrow mb-4">Portfólio</p>
        <span class="rule mb-8"></span>
        <h2 class="wipe t-h2 text-darkbrown">${projetos.length} projetos, ${cats.length} frentes.</h2>
      </div>
      <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar portfólio">
        <button class="pf-tab active" data-filter="all">Todos</button>
        ${cats.map(c => `<button class="pf-tab" data-filter="${c}">${ROTULO[c] || c}</button>`).join('\n        ')}
      </div>
    </div>

    ${cats.map(cat => `
    <div id="${cat}" class="mb-20 scroll-mt-28" data-grupo="${cat}">
      <h3 class="font-serif text-2xl lg:text-3xl text-darkbrown mb-8 reveal">${ROTULO[cat] || cat}</h3>
      <div class="casc grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        ${projetos.filter(p => p.categoria === cat).map(p => `
        <article class="bg-cream border border-sand/60 flex flex-col">
          <div class="media aspect-[4/5]">
            <img src="${p.imagens[0]}" alt="${p.titulo} — projeto ${ROTULO[cat].toLowerCase()} em ${p.local}" loading="lazy" decoding="async" class="w-full h-full object-cover">
          </div>
          <div class="p-7 flex flex-col flex-1">
            <p class="eyebrow mb-2">${p.local} · ${p.ano}</p>
            <h4 class="font-serif text-xl text-darkbrown mb-3">${p.titulo}</h4>
            <p class="t-small ink-70 mb-5 flex-1">${p.descricao}</p>
            <button class="link-arrow self-start" data-galeria='${JSON.stringify(p.imagens)}' data-titulo="${p.titulo}">
              Ver ${p.imagens.length} ${p.imagens.length > 1 ? 'fotos' : 'foto'} <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>`).join('')}
      </div>
    </div>`).join('')}
  </div>
</section>

<div id="lightbox" class="lb" role="dialog" aria-modal="true" aria-label="Galeria de projetos">
  <button class="lb-close" aria-label="Fechar galeria">×</button>
  <div class="lb-content">
    <p id="lb-title" class="lb-title">Galeria</p>
    <div class="lb-img-wrap"><img id="lb-img" src="" alt="Foto do projeto"></div>
    <p id="lb-counter" class="lb-counter">1 / 1</p>
    <div id="lb-thumbs" class="lb-thumbs"></div>
    <button class="lb-nav lb-prev" aria-label="Foto anterior">‹</button>
    <button class="lb-nav lb-next" aria-label="Próxima foto">›</button>
  </div>
</div>

${gradeDepoimentos(depoimentos, { olho: 'Depoimentos' })}

${ctaFinal(site, { titulo: 'Quer um projeto assim<br><em class="text-cream/80">no seu imóvel?</em>' })}`
}
