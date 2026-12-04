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

export function gradeDepoimentos (depoimentos, { olho = '09 · Depoimentos', titulo = 'Quem já passou <em class="text-terracotta">por esse processo.</em>', limite = 0 } = {}) {
  if (limite) depoimentos = depoimentos.slice(0, limite)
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
    <div class="casc grid sm:grid-cols-2 ${depoimentos.length > 3 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'} gap-5 lg:gap-6 items-stretch">
${depoimentos.map(card).join('\n')}
    </div>
  </div>
</section>`
}

/* --------------------------------------------------------------------
   Formatos de contratação. Mostra que a Camila pode ser contratada
   para uma necessidade pontual ou para a condução completa do imóvel.
   -------------------------------------------------------------------- */
export function gradeFormatos (formatos, { olho = 'Formatos', fundo = 'bg-cream' } = {}) {
  return `
<section id="formatos" class="py-24 lg:py-32 px-6 lg:px-12 ${fundo}">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({
      olho,
      titulo: 'Como podemos <em class="text-terracotta">trabalhar juntos.</em>',
      lead: formatos.nota,
      classe: 'mb-14'
    })}
    <div class="casc grid sm:grid-cols-2 xl:grid-cols-4 gap-px bg-sand/50 border border-sand/50">
      ${formatos.itens.map(f => `
      <article class="formato bg-cream p-8 lg:p-9 flex flex-col">
        <p class="font-serif italic text-terracotta text-2xl leading-none mb-6" aria-hidden="true">${f.n}</p>
        <h3 class="t-h3 font-serif text-darkbrown mb-2">${f.titulo}</h3>
        <p class="text-[11px] tracking-[.16em] uppercase text-terracotta mb-5">${f.quando}</p>
        <p class="t-small ink-70 mb-7 flex-1">${f.texto}</p>
        <ul class="flex flex-wrap gap-2 mb-7">
          ${f.exemplos.map(e => `<li class="tag-escopo">${e}</li>`).join('\n          ')}
        </ul>
        <a href="/contato" class="link-arrow mt-auto">Começar por aqui <span aria-hidden="true">&rarr;</span></a>
      </article>`).join('')}
    </div>
  </div>
</section>`
}

/* --------------------------------------------------------------------
   Diferencial da gestão: os sete controles e o painel ilustrativo.
   O painel é um modelo — nunca exibe dado real de cliente.
   -------------------------------------------------------------------- */
export function blocoGestao (metodo, { painel = true, olho } = {}) {
  const g = metodo.gestao
  const pin = {
    aberta: ['Aberta', 'pin-aberta'],
    aguardando: ['Aguardando cliente', 'pin-aguardando'],
    resolvida: ['Resolvida', 'pin-resolvida']
  }
  return `
<section id="gestao" class="py-24 lg:py-32 px-6 lg:px-12 bg-darkbrown text-cream relative overflow-hidden">
  <img src="/assets/img/marca/monograma-claro-g.webp" alt="" aria-hidden="true" class="marca-dagua -left-28 bottom-0 hidden lg:block">
  <div class="max-w-content mx-auto relative">
    <div class="max-w-3xl mb-16 reveal">
      <p class="eyebrow !text-terracotta mb-4">${olho || g.olho}</p>
      <span class="rule rule-light mb-8"></span>
      <h2 class="wipe t-h2 text-cream">${g.titulo}</h2>
      <p class="t-lead text-cream/75 mt-6">${g.lead}</p>
    </div>
    <div class="casc grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-x-10">
      ${g.controles.map(c => `
      <div class="border-t border-cream/20 pt-5">
        <p class="font-serif italic text-sand text-lg leading-none mb-3" aria-hidden="true">${c.n}</p>
        <h3 class="font-serif text-lg lg:text-xl text-cream mb-2 leading-snug">${c.t}</h3>
        <p class="t-small text-cream/65">${c.d}</p>
      </div>`).join('')}
    </div>
    ${g.evidencias ? `
    <div class="mt-20 lg:mt-24 grid lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] gap-10 lg:gap-16 items-center reveal">
      <figure class="obra media aspect-[4/5]">
        <img src="${g.evidencias.foto.src}" alt="${g.evidencias.foto.alt}" width="900" height="1125" loading="lazy" decoding="async" class="w-full h-full object-cover">
      </figure>
      <div>
        <h3 class="font-serif text-2xl lg:text-3xl text-cream mb-5">${g.evidencias.titulo}</h3>
        <p class="t-lead text-cream/75 max-w-xl">${g.evidencias.texto}</p>
        <p class="t-small text-cream/40 italic mt-6">${g.evidencias.legenda}</p>
      </div>
    </div>` : ''}
    ${painel ? `
    <div class="mt-20 lg:mt-24 reveal">
      <div class="flex flex-wrap items-baseline justify-between gap-3 mb-6">
        <h3 class="font-serif text-2xl lg:text-3xl text-cream">${g.painel.titulo}</h3>
        <p class="t-small text-cream/45 italic max-w-md">${g.painel.aviso}</p>
      </div>
      <div class="painel grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div class="painel-col">
          <p class="painel-olho">Evolução das etapas</p>
          ${g.painel.etapas.map(e => `
          <div class="painel-etapa">
            <div class="flex items-baseline justify-between gap-4 mb-2">
              <p class="t-small text-cream/85">${e.t}</p>
              <p class="painel-pct">${e.pct}%</p>
            </div>
            <div class="painel-trilha"><span class="painel-barra" style="--pct:${e.pct}%"></span></div>
            <p class="painel-status">${e.s}</p>
          </div>`).join('')}
        </div>
        <div class="painel-col painel-lateral">
          <p class="painel-olho">Pendências em controle</p>
          <ul class="mb-10 space-y-4">
            ${g.painel.pendencias.map(d => `
            <li class="flex items-start justify-between gap-4">
              <span class="t-small text-cream/80">${d.t}<br><span class="text-cream/40 text-[11px]">Responsável: ${d.dono}</span></span>
              <span class="pin ${pin[d.st][1]}">${pin[d.st][0]}</span>
            </li>`).join('')}
          </ul>
          <p class="painel-olho">Decisões aprovadas</p>
          <ul class="space-y-3">
            ${g.painel.decisoes.map(d => `
            <li class="border-l border-terracotta/70 pl-4">
              <span class="t-small text-cream/80 block">${d.t}</span>
              <span class="text-cream/45 text-[11px]">${d.efeito}</span>
            </li>`).join('')}
          </ul>
        </div>
      </div>
    </div>` : ''}
  </div>
</section>`
}

/* --------------------------------------------------------------------
   Soluções como lista tipográfica. Uma imagem só, grande, que troca
   conforme o cursor percorre a lista — no lugar de oito cards.
   No celular não existe hover: vira lista empilhada com a foto de cada
   frente acima do texto.
   -------------------------------------------------------------------- */
export function listaSolucoes (servicos, site, { olho = 'Soluções' } = {}) {
  const alvo = s => s.pagina ? `/solucoes/${s.slug}` : '/contato'
  return `
<section id="solucoes" class="py-24 lg:py-32 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({
      olho,
      titulo: 'Muito além <em class="text-terracotta">do projeto.</em>',
      lead: 'Comece pelo seu problema — a frente de trabalho vem depois. Uma vistoria isolada vale tanto quanto a condução completa.',
      classe: 'mb-16'
    })}

    <div class="sol-bloco grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 lg:gap-16 items-center">
      <ol class="sol-lista reveal">
        ${servicos.map((s, i) => `
        <li>
          <a href="${alvo(s)}" class="sol-item" data-sol="${i}">
            <span class="sol-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            <span class="sol-texto">
              <span class="sol-nome">${s.nome}</span>
              <span class="sol-problema">&ldquo;${s.problema}&rdquo;</span>
            </span>
            <span class="sol-seta" aria-hidden="true">&rarr;</span>
          </a>
          <p class="sol-resumo">${s.resumo}</p>
        </li>`).join('')}
      </ol>

      <div class="sol-palco media" aria-hidden="true">
        ${servicos.map((s, i) => `
        <img src="${s.imagem}" alt="" loading="lazy" decoding="async" data-palco="${i}" class="${i === 0 ? 'ativa' : ''}">`).join('')}
        <p class="sol-legenda"><span data-legenda>${servicos[0].resumo}</span></p>
      </div>
    </div>
  </div>
</section>`
}
