import { ctaFinal, cabecalhoSecao } from '../partials/blocos.js'

export const meta = {
  rota: '/sobre',
  titulo: 'Camila Luz, arquiteta e urbanista em João Pessoa',
  descricao: 'Camila Luz é arquiteta, urbanista e designer de interiores em João Pessoa. Atendimento em Recife, João Pessoa e Aracaju. Conheça o trabalho, do conceito à entrega.',
  og: '/assets/img/camila-retrato.webp'
}

export function render ({ site }) {
  return `
<section class="pt-36 lg:pt-44 pb-24 lg:pb-32 px-6 lg:px-12 bg-warm">
  <div class="max-w-[1200px] mx-auto">
    <div class="grid lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-12 lg:gap-20 items-start">
      <div class="reveal">
        <div class="media aspect-[4/5] shadow-[0_40px_90px_-40px_rgba(60,28,5,.6)]">
          <img src="/assets/img/camila-retrato-2.webp" alt="Camila Luz, arquiteta, urbanista e designer de interiores em ${site.cidade}" width="1126" height="1397" loading="eager" decoding="async" class="w-full h-full object-cover object-[50%_28%]">
        </div>
        <div class="grid grid-cols-2 gap-px bg-sand/60 mt-px">
          <div class="bg-warm px-4 py-4">
            ${site.registro
              ? `<p class="font-serif text-lg text-terracotta leading-none">${site.registro}${site.registroNumero ? ' ' + site.registroNumero : ''}</p>
            <p class="text-[10px] tracking-[.2em] uppercase ink-60 mt-1.5">Registro profissional</p>`
              : `<p class="font-serif text-lg text-terracotta leading-none">${site.regiao}</p>
            <p class="text-[10px] tracking-[.2em] uppercase ink-60 mt-1.5">Atendimento</p>`}
          </div>
          <div class="bg-warm px-4 py-4">
            <p class="font-serif text-lg text-terracotta leading-none">Desde ${site.desde}</p>
            <p class="text-[10px] tracking-[.2em] uppercase ink-60 mt-1.5">Trajetória</p>
          </div>
        </div>
      </div>

      <div class="reveal">
        <p class="eyebrow mb-4">Sobre</p>
        <span class="rule mb-8"></span>
        <h1 class="t-h2 font-serif text-darkbrown mb-3">Camila Luz.</h1>
        <p class="font-serif italic text-terracotta text-xl lg:text-2xl mb-9">
          Arquiteta, urbanista e designer de interiores · ${site.cidade} / ${site.estado}
        </p>

        <p class="font-serif text-darkbrown text-[clamp(1.45rem,2.3vw,2rem)] leading-[1.25] mb-8 border-l border-terracotta pl-6 lg:pl-7">
          Acredito que um bom projeto começa muito antes do primeiro traço.
          Começa entendendo <em class="text-terracotta">quem você é</em>, como vive, o que valoriza
          e o que espera sentir quando estiver dentro daquele espaço.
        </p>

        <div class="space-y-5 t-body ink-70 max-w-2xl">
          <p>
            Sou arquiteta, urbanista e designer de interiores, e encontrei na arquitetura uma forma
            de transformar sonhos, necessidades e histórias em ambientes que fazem sentido
            para quem vai vivê-los.
          </p>
          <p>
            Gosto de estar presente em cada etapa — do primeiro conceito aos últimos detalhes da obra.
            Acompanho escolhas, fornecedores, acabamentos, compras e execução, porque acredito que o
            projeto só está realmente pronto quando tudo aquilo que foi imaginado se transforma em realidade.
          </p>
          <p>
            Meu trabalho é unir <strong class="font-normal text-darkbrown">estética, funcionalidade e cuidado</strong>
            para criar espaços atemporais, personalizados e possíveis.
          </p>
          <p class="font-serif italic text-darkbrown text-xl lg:text-[1.6rem] leading-snug pt-3">
            Em ${site.regiao}, cuido de cada projeto como se fosse meu — com proximidade,
            responsabilidade e atenção aos detalhes que fazem toda a diferença.
          </p>
        </div>

        <div class="flex flex-wrap gap-3 mt-10">
          <a href="/contato" class="btn btn-ghost">Conversar com a Camila</a>
          <a href="/projetos" class="btn btn-ghost !border-transparent !px-0 !text-terracotta hover:!bg-transparent hover:!text-darkbrown">Ver projetos →</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Antes de decidir', titulo: 'O que custa caro <em class="text-terracotta">não é o projeto.</em>', classe: 'mb-14' })}
    <div class="casc grid sm:grid-cols-3 gap-px bg-sand/50 border border-sand/50">
      ${[
        ['Retrabalho', 'Decisão tomada na obra, sem projeto, costuma ser refeita — e a segunda vez sai do seu bolso.'],
        ['Susto no orçamento', 'Sem cronograma físico-financeiro amarrado a entregas, o custo só aparece depois que já foi gasto.'],
        ['Documentação frágil', 'Pendência em prefeitura ou cartório compromete o patrimônio muito além da estética — na hora de vender, financiar ou alugar.']
      ].map(([t, d], i) => `
      <div class="bg-cream p-8 lg:p-10">
        <p class="font-serif italic text-terracotta text-2xl mb-3">0${i + 1}</p>
        <h3 class="t-h3 font-serif text-darkbrown mb-3">${t}</h3>
        <p class="t-small ink-70">${d}</p>
      </div>`).join('')}
    </div>
  </div>
</section>

${ctaFinal(site)}`
}
