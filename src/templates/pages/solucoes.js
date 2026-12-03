import { heroInterno, ctaFinal, cabecalhoSecao } from '../partials/blocos.js'

export const meta = {
  rota: '/solucoes',
  titulo: 'Soluções | Arquitetura, Vistoria, Implantação e Interiores — Camila Luz',
  descricao: 'Sete frentes de trabalho para o seu imóvel em João Pessoa: arquitetura, interiores, vistoria, regularização, gestão de implantação, compras, Airbnb e corporativo.',
  og: '/assets/img/projetos/corporativo-01.webp'
}

export function render ({ site, servicos }) {
  const card = s => `
      <article class="bg-cream border border-sand/60 p-0 overflow-hidden flex flex-col reveal">
        <div class="media aspect-[16/10]">
          <img src="${s.imagem}" alt="${s.nome} — ${site.marca}" loading="lazy" decoding="async" class="w-full h-full object-cover">
        </div>
        <div class="p-8 lg:p-10 flex flex-col flex-1">
          <h3 class="t-h3 font-serif text-darkbrown mb-2">${s.nome}</h3>
          <p class="font-serif italic text-terracotta text-lg mb-5">${s.chamada}</p>
          <p class="t-small ink-70 mb-6">${s.resumo}</p>
          <ul class="t-small ink-60 space-y-2 mb-8 flex-1">
            ${s.entregas.slice(0, 4).map(e => `<li class="flex gap-3"><span class="text-terracotta">—</span>${e}</li>`).join('\n            ')}
          </ul>
          ${s.pagina
            ? `<a href="/solucoes/${s.slug}" class="btn btn-ghost self-start">Ver em detalhe</a>`
            : `<a href="/contato" class="link-arrow">Falar sobre este serviço <span aria-hidden="true">→</span></a>`}
        </div>
      </article>`

  return `
${heroInterno({
  olho: 'Soluções',
  titulo: 'Do diagnóstico à operação do imóvel.',
  lead: 'A Camila não vende apenas projetos. Cada frente abaixo pode ser contratada isolada ou combinada — conforme o que o seu imóvel precisa agora.',
  imagem: '/assets/img/projetos/corporativo-01.webp'
})}

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Principais frentes', titulo: 'As quatro mais procuradas.', lead: 'Cada uma com página própria, escopo detalhado e exemplos reais.', classe: 'mb-14' })}
    <div class="grid lg:grid-cols-2 gap-6 lg:gap-8 mb-24">
      ${servicos.filter(s => s.destaque).map(card).join('\n')}
    </div>
    ${cabecalhoSecao({ olho: 'Também atendemos', titulo: 'Outras frentes de trabalho.', classe: 'mb-14' })}
    <div class="grid lg:grid-cols-3 gap-6 lg:gap-8">
      ${servicos.filter(s => !s.destaque).map(card).join('\n')}
    </div>
  </div>
</section>

${ctaFinal(site, {
  titulo: 'Não sabe qual frente é a sua?<br><em class="text-cream/80">Descreva a situação que eu indico o caminho.</em>',
  texto: 'Muitos projetos começam com uma dúvida simples sobre o imóvel. A primeira conversa serve exatamente para isso.'
})}`
}
