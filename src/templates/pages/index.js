import { cabecalhoSecao, ctaFinal, gradeDepoimentos, gradeFormatos, blocoGestao, listaSolucoes } from '../partials/blocos.js'
import { marca } from '../partials/marcas.js'

export const meta = {
  rota: '/',
  titulo: 'Arquitetura e Soluções Imobiliárias em João Pessoa | Camila Luz',
  descricao: 'Arquitetura, interiores, vistoria, regularização técnica, gestão de implantação e compras em João Pessoa. Do serviço pontual à condução completa do imóvel.',
  og: '/assets/img/hero.webp'
}

/* Entrada por intenção: primeiro o momento do cliente, separado entre serviço pontual e solução completa. */
const INTENCOES = [
  { grupo: 'Serviço pontual', nota: 'Uma necessidade delimitada, com entrega própria.', colunas: 'lg:grid-cols-3', itens: [
    { i: 'chave', t: 'Recebeu as chaves', d: 'Vistoria de imóvel novo, com fotos e relatório para cobrar a construtora.', r: '/vistoria-imovel-novo-joao-pessoa', a: 'Ver a vistoria' },
    { i: 'bussola', t: 'Vai receber o imóvel', d: 'Vistoria técnica de entrega, antes de você assinar o termo.', r: '/vistoria-entrega-imovel-joao-pessoa', a: 'Ver a vistoria de entrega' },
    { i: 'carimbo', t: 'Precisa regularizar', d: 'Regularização técnica e documental, com RRT quando aplicável.', r: '/regularizacao-tecnica-imovel-joao-pessoa', a: 'Ver a regularização técnica' }
  ] },
  { grupo: 'Solução completa', nota: 'Projeto e condução do imóvel, do diagnóstico à entrega.', colunas: 'lg:grid-cols-2', itens: [
    { i: 'planta', t: 'Vai reformar', d: 'Projeto de arquitetura e interiores, com gestão da implantação se você quiser.', r: '/solucoes/arquitetura-e-projetos', a: 'Ver o projeto' },
    { i: 'rendimento', t: 'Tem imóvel para alugar ou Airbnb', d: 'Preparação e ambientação para locação e curta temporada.', r: '/solucoes/imoveis-para-locacao-e-airbnb', a: 'Ver a preparação' }
  ] }
]

const OUTRAS = [
  ['Moro de aluguel e quero mudar', '/solucoes/ambientacao-e-interiores'],
  ['Não tenho tempo de tocar a obra', '/solucoes/gestao-de-implantacao'],
  ['Minha empresa precisa de espaço', '/solucoes/solucoes-corporativas'],
  ['Só preciso de uma orientação', '/contato']
]

export function render ({ site, servicos, projetos, depoimentos, metodo, formatos }) {
  const destaques = servicos.filter(s => s.destaque)
  const demais = servicos.filter(s => !s.destaque)
  const amostra = ['NB Hotéis', 'Suíte mobiliada', 'Dojo Whirlpool', 'Residência 01']
    .map(n => projetos.find(p => p.titulo === n)).filter(Boolean)

  return `
<section id="home" class="relative min-h-[92svh] flex items-end overflow-hidden" aria-label="Apresentação">
  <div class="absolute inset-0">
    <img id="hero-media" src="/assets/img/hero.webp" alt="Projeto de interiores assinado por ${site.marca} em ${site.cidade}" width="1170" height="837" fetchpriority="high" decoding="async" class="w-full h-full object-cover">
    <div class="absolute inset-0 hero-shade"></div>
  </div>
  <div id="hero-conteudo" class="relative w-full max-w-content mx-auto px-6 lg:px-12 pt-28 pb-14 sm:pt-32 sm:pb-24 lg:pb-14">
    <div class="max-w-3xl">
      <span class="trust-badge mb-7 hero-in">${site.cidade} · ${site.estado === 'PB' ? 'Paraíba' : site.estado}</span>
      <h1 class="t-display font-serif text-cream mb-6 hero-in">
        Seu imóvel precisa de uma solução.<br class="hidden sm:block">
        <em class="text-sand">Pontual ou completa.</em>
      </h1>
      <p class="t-lead text-cream/85 max-w-xl mb-7 sm:mb-9 hero-in">
        Arquitetura, interiores, vistoria, regularização, ambientação, compras e gestão de
        implantação. Contrate uma frente só — ou a condução do imóvel do diagnóstico à entrega.
      </p>
      <div class="flex flex-wrap gap-3 hero-in">
        <a href="/contato" class="btn btn-terra">Conte o que você precisa</a>
        <a href="/solucoes" class="btn btn-ghost-light">Ver as soluções</a>
      </div>
      <p class="text-cream/60 text-xs mt-6 tracking-wide hero-in">Resposta em até 24h · Sem compromisso</p>
    </div>
    <div class="grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl mt-6 sm:mt-10 lg:mt-16 pt-5 sm:pt-7 lg:pt-8 border-t border-cream/15">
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
    ${cabecalhoSecao({ olho: '01 · Por onde começar', titulo: 'Em que momento está o seu imóvel?', lead: 'Cada situação pede um caminho diferente. Comece pelo seu momento — a solução vem depois.', classe: 'mb-14' })}
    ${INTENCOES.map(g => `
    <div class="mb-12">
      <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-5">
        <p class="eyebrow">${g.grupo}</p>
        <p class="t-small ink-70">${g.nota}</p>
      </div>
      <div class="casc grid ${g.colunas} gap-px bg-sand/50 border border-sand/50">
        ${g.itens.map(p => `
        <a href="${p.r}" class="precisa bg-cream p-7 lg:p-8 block group">
          <span class="precisa-marca">${marca(p.i)}</span>
          <h3 class="t-h3 font-serif text-darkbrown mb-3">${p.t}</h3>
          <p class="t-small ink-70 mb-6">${p.d}</p>
          <span class="link-arrow">${p.a} <span aria-hidden="true">→</span></span>
        </a>`).join('')}
      </div>
    </div>`).join('')}
    <ul class="flex flex-wrap gap-x-8 gap-y-1 reveal">
      ${OUTRAS.map(([t, r]) => `<li><a href="${r}" class="link-arrow">${t} <span aria-hidden="true">→</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

${listaSolucoes(servicos, site, { olho: '02 · Soluções' })}

<section class="px-6 lg:px-12 -mt-8 lg:-mt-12">
  <div class="max-w-content mx-auto text-center reveal">
    <a href="/solucoes" class="btn btn-ghost">Ver todas as soluções em detalhe</a>
  </div>
</section>

${gradeFormatos(formatos, { olho: '03 · Formatos de contratação' })}

<section class="py-24 lg:py-32 px-6 lg:px-12 bg-cream">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: '04 · Como trabalhamos', titulo: 'Da necessidade <em class="text-terracotta">à entrega.</em>', lead: metodo.nota, classe: 'mb-16' })}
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

${blocoGestao(metodo, { painel: false, olho: '05 · O diferencial' })}

<section class="px-6 lg:px-12 pt-14">
  <div class="max-w-content mx-auto text-center reveal">
    <a href="/como-trabalhamos#gestao" class="btn btn-ghost">Ver o acompanhamento na prática</a>
  </div>
</section>

<section class="py-24 lg:py-32 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: '06 · Projetos', titulo: 'Trabalhos entregues.', lead: 'Hotelaria, corporativo, residencial e imóveis de investimento — uma seleção do que foi entregue.', classe: 'mb-14' })}
    <div class="pf-edit">
      ${amostra.map(p => `
      <a href="/projetos#${p.categoria}" class="card group block">
        <div class="media aspect-[4/5]">
          <img src="${p.imagens[0]}" alt="${p.titulo} — ${p.categoria} em ${p.local}" loading="lazy" decoding="async" class="w-full h-full object-cover">
        </div>
        <div class="pf-legenda">
          <h3 class="pf-titulo">${p.titulo}</h3>
          <span class="pf-ano">${p.ano}</span>
        </div>
      </a>`).join('')}
    </div>
    <div class="mt-12 text-center reveal">
      <a href="/projetos" class="btn btn-dark">Ver o portfólio completo</a>
    </div>
  </div>
</section>

${gradeDepoimentos(depoimentos, { olho: '07 · Depoimentos' })}

${ctaFinal(site)}`
}
