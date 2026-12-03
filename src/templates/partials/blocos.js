/** Blocos reutilizáveis entre páginas. */

export function cabecalhoSecao ({ olho, titulo, lead = '', classe = '' }) {
  return `
    <div class="max-w-3xl ${classe} reveal">
      <p class="eyebrow mb-4">${olho}</p>
      <span class="rule mb-8"></span>
      <h2 class="wipe t-h2 text-darkbrown">${titulo}</h2>
      ${lead ? `<p class="t-lead ink-70 mt-6 max-w-2xl">${lead}</p>` : ''}
    </div>`
}

export function heroInterno ({ olho, titulo, lead, imagem, alt }) {
  return `
<section class="hero-interno relative overflow-hidden bg-darkbrown text-cream">
  <div class="absolute inset-0" aria-hidden="true">
    <img src="${imagem}" alt="" class="w-full h-full object-cover opacity-45">
    <div class="absolute inset-0 bg-gradient-to-b from-darkbrown/85 via-darkbrown/70 to-darkbrown/95"></div>
  </div>
  <div class="relative max-w-content mx-auto px-6 lg:px-12 pt-40 pb-20 lg:pt-48 lg:pb-28">
    <p class="eyebrow !text-sand mb-4">${olho}</p>
    <h1 class="t-display-sm font-serif text-cream max-w-4xl">${titulo}</h1>
    <p class="t-lead text-cream/80 max-w-2xl mt-7">${lead}</p>
  </div>
</section>`
}

export function ctaFinal (site, { titulo, texto, botao = 'Falar com a Camila' } = {}) {
  return `
<section class="px-6 lg:px-12 pb-24 lg:pb-32 pt-4">
  <div class="max-w-content mx-auto">
    <div class="bg-sage text-cream px-8 py-16 lg:px-16 lg:py-24 reveal">
      <div class="max-w-3xl mx-auto text-center flex flex-col items-center">
        <img src="/assets/img/marca/monograma-claro-g.webp" alt="" aria-hidden="true" width="285" height="200" class="h-16 w-auto mb-8 opacity-95">
        <h2 class="wipe t-h2 text-cream mb-5">${titulo || 'Conte o que você precisa.<br><em class="text-cream/80">Encontramos a melhor solução para o seu imóvel.</em>'}</h2>
        <p class="t-lead text-cream/85 max-w-2xl mb-10">${texto || 'A primeira conversa é objetiva, gratuita e sem compromisso. Avaliamos o que faz sentido para o seu caso — e você decide se quer seguir.'}</p>
        <a href="/contato" class="btn btn-cream">${botao}</a>
      </div>
    </div>
  </div>
</section>`
}

export function gradeDepoimentos (depoimentos, { olho = '09 · Depoimentos', titulo = 'Quem já passou <em class="text-terracotta">por esse processo.</em>' } = {}) {
  const card = d => `
      <blockquote class="dep bg-cream border border-sand/60 p-7 lg:p-8 flex flex-col reveal">
        <p class="font-serif text-5xl text-terracotta leading-[.55] mb-5" aria-hidden="true">&ldquo;</p>
        <p class="t-small ink-70 italic mb-6">${d.trecho}</p>
        <details class="mb-7 group">
          <summary class="link-arrow !text-[10px]">Ler completo <span class="faq-icon" aria-hidden="true">+</span></summary>
          <div class="t-small ink-70 italic mt-5 space-y-3 border-l border-sand pl-5">
            ${d.completo.map(p => `<p>${p}</p>`).join('\n            ')}
          </div>
        </details>
        <footer class="mt-auto pt-6 border-t border-sand/70">
          <p class="font-serif text-lg text-darkbrown leading-tight">${d.nome}</p>
          <p class="text-[10px] tracking-[.22em] uppercase text-terracotta mt-2">${d.papel}</p>
        </footer>
      </blockquote>`
  return `
<section id="depoimentos" class="py-24 lg:py-32 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho, titulo, lead: 'Clientes corporativos, residenciais e investidores — nas palavras deles.', classe: 'mb-14' })}
    <div class="casc grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-stretch">
${depoimentos.map(card).join('\n')}
    </div>
  </div>
</section>`
}
