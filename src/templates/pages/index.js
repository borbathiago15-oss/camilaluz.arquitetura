import { cabecalhoSecao, ctaFinal, gradeDepoimentos } from '../partials/blocos.js'

export const meta = {
  rota: '/',
  titulo: 'Camila Luz Arquitetura & Interiores | Arquitetura, Interiores e Soluções Imobiliárias em João Pessoa',
  descricao: 'Arquitetura, interiores, vistoria, regularização, gestão de implantação e compras em João Pessoa. Da demanda pontual à condução completa do seu imóvel.',
  og: '/assets/img/hero.webp'
}

const PRECISO = [
  { t: 'Vou receber um imóvel novo', d: 'Vistoria de recebimento com relatório técnico das não conformidades.', r: '/solucoes/vistoria-e-regularizacao' },
  { t: 'Quero transformar meu espaço', d: 'Projeto de arquitetura e interiores, com ou sem obra.', r: '/solucoes#arquitetura-e-projetos' },
  { t: 'Não tenho tempo de tocar a obra', d: 'Gestão da implantação: fornecedores, compras, prazos e execução.', r: '/solucoes/gestao-de-implantacao' },
  { t: 'Quero rentabilizar um imóvel', d: 'Preparação e ambientação para locação e curta temporada.', r: '/solucoes/imoveis-para-locacao-e-airbnb' },
  { t: 'Preciso resolver pendências', d: 'Regularização junto à prefeitura e ao cartório.', r: '/solucoes/vistoria-e-regularizacao' },
  { t: 'Minha empresa precisa de espaço', d: 'Escritórios, clínicas, consultórios e ambientes comerciais.', r: '/solucoes/solucoes-corporativas' }
]

export function render ({ site, servicos, projetos, depoimentos, metodo }) {
  const destaques = servicos.filter(s => s.destaque)
  const demais = servicos.filter(s => !s.destaque)
  const amostra = [projetos[0], projetos[6], projetos[3], projetos[1]].filter(Boolean)

  return `
<section id="home" class="relative min-h-[92svh] flex items-end overflow-hidden" aria-label="Apresentação">
  <div class="absolute inset-0">
    <img id="hero-media" src="/assets/img/hero.webp" alt="Projeto de interiores assinado por ${site.marca} em ${site.cidade}" width="1170" height="837" fetchpriority="high" decoding="async" class="w-full h-full object-cover">
    <div class="absolute inset-0 hero-shade"></div>
  </div>
  <div id="hero-conteudo" class="relative w-full max-w-content mx-auto px-6 lg:px-12 pt-32 pb-24 lg:pb-14">
    <div class="max-w-3xl">
      <span class="trust-badge mb-7 hero-in">${site.cidade} · ${site.estado === 'PB' ? 'Paraíba' : site.estado}</span>
      <h1 class="t-display font-serif text-cream mb-6 hero-in">
        Arquitetura, interiores e<br class="hidden sm:block">
        <em class="text-sand">soluções imobiliárias.</em>
      </h1>
      <p class="t-lead text-cream/85 max-w-xl mb-9 hero-in">
        Da vistoria de recebimento à entrega do imóvel pronto para viver ou operar.
        Você contrata desde uma necessidade pontual até a condução completa do projeto.
      </p>
      <div class="flex flex-wrap gap-3 hero-in">
        <a href="/contato" class="btn btn-terra">Conte o que você precisa</a>
        <a href="/solucoes" class="btn btn-ghost-light">Ver as soluções</a>
      </div>
      <p class="text-cream/60 text-xs mt-6 tracking-wide hero-in">Resposta em até 24h · Sem compromisso</p>
    </div>
    <div class="grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl mt-10 lg:mt-16 pt-7 lg:pt-8 border-t border-cream/15">
      ${site.numeros.map((n, i) => `
      <div class="hero-kpi kpi ${i === 0 ? 'pl-0' : 'pl-3 sm:pl-4 lg:pl-7'}">
        <p class="font-serif text-2xl sm:text-3xl lg:text-[2.75rem] text-cream leading-none whitespace-nowrap"><span class="kpi-num" data-count="${n.valor}" data-pre="${n.prefixo}" data-pos="${n.sufixo}">${n.prefixo}${n.valor}${n.sufixo}</span></p>
        <span class="kpi-bar"></span>
        <p class="text-[8px] sm:text-[10px] tracking-[.14em] sm:tracking-[.24em] uppercase text-cream/55 mt-2 leading-tight">${n.rotulo}</p>
      </div>`).join('')}
    </div>
  </div>
  <div class="scroll-hint absolute bottom-6 right-6 lg:right-12 hidden lg:flex flex-col items-center gap-3">
    <span></span>
    <p class="text-cream/50 text-[9px] tracking-[.32em] uppercase [writing-mode:vertical-rl]">Role</p>
  </div>
</section>

<section id="preciso" class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: '01 · Por onde começar', titulo: 'O que você precisa resolver?', lead: 'Cada situação pede um caminho diferente. Comece pelo seu problema — a solução vem depois.', classe: 'mb-14' })}
    <div class="casc grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-sand/50 border border-sand/50">
      ${PRECISO.map(p => `
      <a href="${p.r}" class="precisa bg-cream p-8 lg:p-10 block group">
        <h3 class="t-h3 font-serif text-darkbrown mb-3">${p.t}</h3>
        <p class="t-small ink-70 mb-6">${p.d}</p>
        <span class="link-arrow">Ver solução <span aria-hidden="true">→</span></span>
      </a>`).join('')}
    </div>
  </div>
</section>

<section id="solucoes" class="py-24 lg:py-32 px-6 lg:px-12 bg-warm relative overflow-hidden">
  <img src="/assets/img/marca/monograma-cobre.webp" alt="" aria-hidden="true" class="marca-dagua -right-24 top-10 hidden lg:block">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: '02 · Soluções', titulo: 'Muito além do projeto.', lead: 'Sete frentes de trabalho que cobrem o imóvel do diagnóstico à operação. Contrate uma ou a jornada inteira.', classe: 'mb-14' })}
    <div class="casc grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
      ${destaques.map(s => `
      <a href="/solucoes/${s.slug}" class="area-card card group text-left flex flex-col">
        <div class="media aspect-[4/5]">
          <img src="${s.imagem}" alt="${s.nome} — ${site.marca}" loading="lazy" decoding="async" class="w-full h-full object-cover">
        </div>
        <div class="p-7 flex flex-col flex-1">
          <h3 class="t-h3 font-serif text-darkbrown mb-3">${s.nome}</h3>
          <p class="t-small ink-70 mb-6 flex-1">${s.resumo}</p>
          <span class="link-arrow">Conhecer <span aria-hidden="true">→</span></span>
        </div>
      </a>`).join('')}
    </div>
    <div class="casc grid sm:grid-cols-3 gap-px bg-sand/50 border border-sand/50">
      ${demais.map(s => `
      <div id="${s.slug}" class="bg-warm p-7 lg:p-8">
        <h3 class="t-h3 font-serif text-darkbrown mb-3">${s.nome}</h3>
        <p class="t-small ink-70">${s.resumo}</p>
      </div>`).join('')}
    </div>
    <div class="mt-12 text-center reveal">
      <a href="/solucoes" class="btn btn-ghost">Ver todas as soluções em detalhe</a>
    </div>
  </div>
</section>

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: '03 · Como trabalhamos', titulo: 'Da necessidade <em class="text-terracotta">à entrega.</em>', lead: metodo.nota, classe: 'mb-16' })}
    <div class="relative">
      <div id="linha-metodo" class="hidden lg:block absolute top-[30px] left-[10%] right-[10%] h-px bg-sand"></div>
      <div class="casc grid sm:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 relative">
        ${metodo.etapas.map(e => `
        <div class="step text-center lg:px-2">
          <div class="step-num mb-6">${e.n}</div>
          <h3 class="t-h3 font-serif text-darkbrown mb-3">${e.titulo}</h3>
          <p class="t-small ink-70 mb-3">${e.o_que}</p>
          <p class="t-small font-serif italic text-terracotta">${e.voce_ganha}</p>
        </div>`).join('')}
      </div>
    </div>
    <div class="mt-14 text-center reveal">
      <a href="/como-trabalhamos" class="btn btn-ghost">Entender o processo completo</a>
    </div>
  </div>
</section>

<section id="acompanhamento" class="py-24 lg:py-32 px-6 lg:px-12 bg-darkbrown text-cream">
  <div class="max-w-content mx-auto">
    <div class="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-14 lg:gap-20 items-start">
      <div class="reveal">
        <p class="eyebrow !text-terracotta mb-4">04 · Diferencial</p>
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
    ${cabecalhoSecao({ olho: '05 · Projetos', titulo: 'Trabalhos entregues.', lead: 'Uma seleção entre residenciais, corporativos e imóveis de investimento.', classe: 'mb-14' })}
    <div class="casc grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
      ${amostra.map(p => `
      <a href="/projetos#${p.categoria}" class="card group block">
        <div class="media aspect-[4/5]">
          <img src="${p.imagens[0]}" alt="${p.titulo} — ${p.categoria} em ${p.local}" loading="lazy" decoding="async" class="w-full h-full object-cover">
        </div>
        <div class="pt-5">
          <p class="eyebrow mb-2">${p.categoria}</p>
          <h3 class="font-serif text-xl text-darkbrown">${p.titulo}</h3>
        </div>
      </a>`).join('')}
    </div>
    <div class="mt-12 text-center reveal">
      <a href="/projetos" class="btn btn-dark">Ver o portfólio completo</a>
    </div>
  </div>
</section>

${gradeDepoimentos(depoimentos, { olho: '06 · Depoimentos' })}

${ctaFinal(site)}`
}
