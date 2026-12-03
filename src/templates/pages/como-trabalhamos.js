import { heroInterno, ctaFinal, cabecalhoSecao } from '../partials/blocos.js'

export const meta = {
  rota: '/como-trabalhamos',
  titulo: 'Como Trabalhamos | Método e Acompanhamento — Camila Luz Arquitetura',
  descricao: 'As cinco etapas do atendimento: entendimento, diagnóstico, proposta, execução e entrega — adaptadas ao que cada imóvel precisa.',
  og: '/assets/img/projetos/residencial-01.webp'
}

export function render ({ site, metodo }) {
  return `
${heroInterno({
  olho: 'Como trabalhamos',
  titulo: 'Um processo que se adapta ao seu caso.',
  lead: metodo.nota,
  imagem: '/assets/img/projetos/residencial-01.webp'
})}

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'As etapas', titulo: 'Da necessidade <em class="text-terracotta">à entrega.</em>', classe: 'mb-16' })}
    <div class="space-y-px bg-sand/50 border border-sand/50">
      ${metodo.etapas.map(e => `
      <div class="bg-cream grid md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] gap-6 md:gap-10 p-8 lg:p-10 items-start reveal">
        <div class="step-num shrink-0">${e.n}</div>
        <div>
          <h3 class="t-h3 font-serif text-darkbrown mb-3">${e.titulo}</h3>
          <p class="t-small ink-70">${e.o_que}</p>
        </div>
        <div class="md:border-l md:border-sand/70 md:pl-10">
          <p class="eyebrow mb-2 text-[10px]">O que você ganha</p>
          <p class="t-small font-serif italic text-terracotta text-base">${e.voce_ganha}</p>
        </div>
      </div>`).join('')}
    </div>
    <p class="t-small ink-60 italic mt-8 max-w-2xl reveal">${metodo.nota}</p>
  </div>
</section>

<section class="py-24 lg:py-32 px-6 lg:px-12 bg-darkbrown text-cream">
  <div class="max-w-content mx-auto">
    <div class="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-14 lg:gap-20 items-start">
      <div class="reveal">
        <p class="eyebrow !text-terracotta mb-4">Transparência</p>
        <span class="rule rule-light mb-8"></span>
        <h2 class="wipe t-h2 text-cream">${metodo.acompanhamento.titulo}</h2>
        <p class="t-lead text-cream/75 mt-6">${metodo.acompanhamento.texto}</p>
      </div>
      <div class="casc grid sm:grid-cols-2 gap-8 lg:gap-10">
        ${metodo.acompanhamento.itens.map(i => `
        <div class="border-t border-cream/20 pt-6">
          <h3 class="t-h3 font-serif text-cream mb-2">${i.t}</h3>
          <p class="t-small text-cream/70">${i.d}</p>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="py-24 lg:py-32 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Transformação', titulo: 'O antes e o depois <em class="text-terracotta">de um projeto.</em>', lead: 'Mesmo imóvel, percepção radicalmente diferente. Arraste o controle.', classe: 'mb-12' })}
    <div class="ba-wrapper shadow-[0_50px_110px_-50px_rgba(60,28,5,.75)]" id="ba1" style="aspect-ratio:16/10;">
      <img src="/assets/img/transformacao-depois.webp" alt="Depois — ambiente após o projeto da ${site.marca}" loading="lazy" decoding="async" class="w-full h-full object-cover">
      <div class="ba-img-after">
        <img src="/assets/img/transformacao-antes.webp" alt="Antes — imóvel original, sem projeto" loading="lazy" decoding="async" class="w-full h-full object-cover">
      </div>
      <div class="ba-handle"></div>
      <span class="ba-dica">Arraste</span>
      <span class="ba-label left-5">Antes</span>
      <span class="ba-label right-5">Depois</span>
    </div>
  </div>
</section>

${ctaFinal(site, { titulo: 'Seu imóvel, seu objetivo,<br><em class="text-cream/80">uma solução sob medida.</em>' })}`
}
