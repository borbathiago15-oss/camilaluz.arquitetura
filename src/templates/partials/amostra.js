import { cabecalhoSecao } from './blocos.js'

/* Amostra ilustrativa do entregável das vistorias (src/data/amostra-relatorio.json). */

const bloco = (n, titulo, corpo) => `
      <section class="am-bloco">
        <h3 class="am-titulo"><span aria-hidden="true">${n}</span>${titulo}</h3>
        ${corpo}
      </section>`

const pares = lista => `
        <dl class="am-pares">${lista.map(([k, v]) => `
          <div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
        </dl>`

export function amostraRelatorio (a) {
  return `
<section id="amostra" class="px-6 lg:px-12 pb-20 lg:pb-28">
  <div class="max-w-[960px] mx-auto">
    ${cabecalhoSecao({ olho: 'Amostra do relatório', titulo: 'Veja como o resultado <em class="text-terracotta">chega até você.</em>', lead: a.aviso, classe: 'mb-10' })}
    <article class="am-folha" aria-label="Amostra de relatório de vistoria">
      <header class="am-capa">
        <p class="am-selo">Exemplo</p>
        <p class="font-serif text-2xl lg:text-3xl leading-tight">${a.titulo}</p>
      </header>
      ${bloco(1, 'Identificação', pares(a.identificacao))}
      ${bloco(2, 'Objetivo e metodologia', `
        <p class="t-small ink-70 mb-3">${a.objetivo}</p>
        <p class="t-small ink-70">${a.metodologia}</p>`)}
      ${bloco(3, 'Não conformidades por gravidade', `
        <ul class="grid sm:grid-cols-3 gap-px bg-sand/60 border border-sand/60">${a.gravidades.map(g => `
          <li class="bg-cream p-5">
            <p class="font-serif text-3xl text-darkbrown leading-none mb-1">${g.total}</p>
            <p class="eyebrow mb-2">${g.nome}</p>
            <p class="text-[13px] leading-relaxed ink-70">${g.criterio}</p>
          </li>`).join('')}
        </ul>`)}
      ${bloco(4, 'Análise por ambiente', pares(a.ambientes.map(x => [x.nome, `<strong>${x.situacao}.</strong> ${x.detalhe}`])))}
      ${bloco(5, 'Registro fotográfico', `
        <p class="t-small ink-70 mb-4">${a.fotos}</p>
        <ul class="grid sm:grid-cols-2 gap-3">${a.legendas.map(l => `
          <li class="am-foto">${l}</li>`).join('')}
        </ul>`)}
      ${bloco(6, 'Ocorrência NC-01', pares(a.ocorrencia))}
      ${bloco(7, 'Conclusão e limites', `
        <p class="t-small text-darkbrown mb-3"><strong>${a.conclusao}</strong></p>
        <p class="t-small ink-70">${a.limites}</p>`)}
    </article>
  </div>
</section>`
}
