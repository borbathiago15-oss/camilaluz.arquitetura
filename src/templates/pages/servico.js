import { heroInterno, ctaFinal } from '../partials/blocos.js'

/** Template usado pelas páginas de serviço (uma por serviço com pagina:true). */
export function metaDe (s, site) {
  return {
    rota: `/solucoes/${s.slug}`,
    titulo: `${s.seoTitle} | ${site.marcaCurta}`,
    descricao: s.seoDesc,
    og: s.imagem
  }
}

export function jsonLdDe (s, site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.nome,
    serviceType: s.nome,
    description: s.seoDesc,
    areaServed: { '@type': 'City', name: site.cidade },
    provider: {
      '@type': 'ProfessionalService',
      name: site.marca,
      telephone: '+' + site.contato.whatsapp,
      address: { '@type': 'PostalAddress', addressLocality: site.cidade, addressRegion: site.estado, addressCountry: 'BR' },
      url: site.dominio
    },
    url: `${site.dominio}/solucoes/${s.slug}`
  }
}

/* Atalhos para as páginas por intenção, na página-mãe do serviço. */
const atalhos = paginas => `
<section class="pt-20 lg:pt-24 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    <h2 class="t-h3 font-serif text-darkbrown mb-6">Escolha pelo seu momento</h2>
    <ul class="grid sm:grid-cols-3 gap-px bg-sand/50 border border-sand/50">
      ${paginas.map(p => `
      <li class="bg-cream">
        <a href="/${p.slug}" class="precisa block p-7 h-full">
          <span class="eyebrow block mb-3">${p.momento}</span>
          <span class="t-h3 font-serif text-darkbrown block">${p.titulo}</span>
        </a>
      </li>`).join('')}
    </ul>
    <p class="t-small ink-70 mt-5">Regularização aqui é técnica e documental. Usucapião e adjudicação compulsória são serviços de advogado e não são feitos pelo escritório.</p>
  </div>
</section>`

export function render ({ site, servico: s, outros, depoimentos, paginasLocais = [] }) {
  return `
${heroInterno({ olho: 'Solução', titulo: s.chamada, lead: s.resumo, imagem: s.imagem })}
${s.paginasLocais && paginasLocais.length ? atalhos(paginasLocais) : ''}

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-14 lg:gap-20 items-start">
    <div class="reveal">
      <p class="eyebrow mb-4">Para quem é</p>
      <span class="rule mb-8"></span>
      <h2 class="wipe t-h2 text-darkbrown mb-6">${s.nome}</h2>
      <p class="t-lead ink-70 mb-8">${s.paraQuem}</p>
      <p class="font-serif italic text-darkbrown text-xl lg:text-2xl leading-snug border-l border-terracotta pl-6">${s.resolve}</p>
      <div class="mt-10 flex flex-wrap gap-3">
        <a href="/contato" class="btn btn-dark">Solicitar proposta</a>
        <a href="/como-trabalhamos" class="btn btn-ghost">Como funciona</a>
      </div>
    </div>
    <div class="reveal">
      <p class="eyebrow mb-4">O que está incluído</p>
      <span class="rule mb-8"></span>
      <ul class="divide-y divide-sand/70 border-y border-sand/70">
        ${s.entregas.map((e, i) => `
        <li class="flex gap-5 py-5">
          <span class="font-serif italic text-terracotta text-xl leading-none w-7 shrink-0">${String(i + 1).padStart(2, '0')}</span>
          <span class="t-small ink-70">${e}</span>
        </li>`).join('')}
      </ul>
      <p class="t-small ink-60 mt-6 italic">O escopo final é ajustado ao seu imóvel e apresentado na proposta, antes de qualquer compromisso.</p>
    </div>
  </div>
</section>

<section class="py-20 lg:py-24 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    <div class="max-w-3xl mb-12 reveal">
      <p class="eyebrow mb-4">Outras frentes</p>
      <span class="rule mb-8"></span>
      <h2 class="wipe t-h2 text-darkbrown">Pode ser que você precise também.</h2>
    </div>
    <div class="casc grid sm:grid-cols-3 gap-6">
      ${outros.map(o => `
      <a href="${o.pagina ? `/solucoes/${o.slug}` : '/solucoes#' + o.slug}" class="bg-cream border border-sand/60 p-7 block group hover:border-terracotta transition-colors">
        <h3 class="t-h3 font-serif text-darkbrown mb-3">${o.nome}</h3>
        <p class="t-small ink-70 mb-5">${o.resumo}</p>
        <span class="link-arrow">Ver <span aria-hidden="true">→</span></span>
      </a>`).join('')}
    </div>
  </div>
</section>

${ctaFinal(site, { titulo: `Vamos falar sobre<br><em class="text-cream/80">${s.nome.toLowerCase()}?</em>`, botao: 'Solicitar proposta' })}`
}
