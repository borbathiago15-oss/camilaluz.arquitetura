import { ctaFinal, cabecalhoSecao } from '../partials/blocos.js'
import { linkWhatsapp } from '../partials/whatsapp.js'

/* Páginas de serviço por intenção de busca (src/data/paginas-locais.json).
   Só as com "publicado": true são geradas. */

const OBRIGATORIOS = ['titulo', 'seoTitle', 'seoDesc', 'problema', 'beneficio', 'botao', 'mensagem', 'visual',
  'paraQuem', 'itens', 'entregaveis', 'passos', 'limites', 'faq', 'momentos']

export function validar (p) {
  const faltam = OBRIGATORIOS.filter(c => !p[c] || (Array.isArray(p[c]) && !p[c].length))
  if (faltam.length) throw new Error(`paginas-locais.json: "${p.slug}" está como publicado, mas falta: ${faltam.join(', ')}`)
}

export function metaDe (p, site) {
  return {
    rota: `/${p.slug}`,
    titulo: `${p.seoTitle} | ${site.marcaCurta}`,
    descricao: p.seoDesc,
    og: p.og || p.visual.src,
    wa: { mensagem: p.mensagem, rotulo: p.botao }
  }
}

export function jsonLdDe (p, site) {
  const url = `${site.dominio}/${p.slug}`
  const negocio = `${site.dominio}/#negocio`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': negocio,
        name: site.marca,
        url: site.dominio,
        telephone: '+' + site.contato.whatsapp,
        image: site.dominio + '/assets/img/hero.webp',
        address: { '@type': 'PostalAddress', addressLocality: site.cidade, addressRegion: site.estado, addressCountry: 'BR' },
        sameAs: [site.contato.instagramUrl]
      },
      {
        '@type': 'Service',
        '@id': `${url}#servico`,
        name: p.titulo,
        serviceType: p.nome,
        description: p.seoDesc,
        url,
        areaServed: { '@type': 'City', name: site.cidade },
        provider: { '@id': negocio }
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#perguntas`,
        mainEntity: p.faq.map(f => ({ '@type': 'Question', name: f.p, acceptedAnswer: { '@type': 'Answer', text: f.r } }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: site.dominio + '/' },
          { '@type': 'ListItem', position: 2, name: p.nome, item: url }
        ]
      }
    ]
  }
}

const SITUACAO = {
  conferido: ['Conferido', 'pin-resolvida'],
  pendencia: ['Pendência', 'pin-aberta'],
  revistoria: ['Rever', 'pin-aguardando']
}

function visual (v) {
  if (v.tipo === 'modelo') {
    return `
      <figure class="painel">
        <div class="painel-col">
          <p class="painel-olho">${v.titulo}</p>
          <ul class="space-y-4">
            ${v.linhas.map(l => `
            <li class="flex items-center justify-between gap-4 border-b border-cream/10 pb-3">
              <span class="t-small text-cream/85">${l.t}</span>
              <span class="pin ${SITUACAO[l.s][1]}">${SITUACAO[l.s][0]}</span>
            </li>`).join('')}
          </ul>
          <figcaption class="text-[12px] text-cream/70 italic mt-5">${v.aviso}</figcaption>
        </div>
      </figure>`
  }
  return `
      <figure>
        <img src="${v.src}" alt="${v.alt}" width="${v.largura}" height="${v.altura}" fetchpriority="high" decoding="async" class="local-foto" style="object-position:${v.posicao || '50% 50%'}">
        ${v.legenda ? `<figcaption class="text-[12px] text-cream/70 italic mt-3">${v.legenda}</figcaption>` : ''}
      </figure>`
}

const campo = (id, nome, rotulo, controle) => `
          <div>
            <label for="${id}" class="rotulo">${rotulo}</label>
            ${controle(id, nome)}
          </div>`

const selecao = (opcoes) => (id, nome) => `<select id="${id}" name="${nome}" class="field" required>
              <option value="">Selecione</option>
              ${opcoes.map(o => `<option>${o}</option>`).join('\n              ')}
            </select>`

const texto = (rotulo, placeholder) => (id, nome) =>
  `<input id="${id}" type="text" name="${nome}" data-rotulo="${rotulo}" class="field" placeholder="${placeholder}" maxlength="80">`

function formulario (p, site) {
  return `
    <form class="form-curto bg-warm p-8 lg:p-12 border border-sand/60"data-wa-rapido="${site.contato.whatsapp}" data-intro="${p.mensagem}" action="https://wa.me/${site.contato.whatsapp}" method="get" target="_blank" aria-label="Enviar o caso pelo WhatsApp">
      <input type="hidden" name="text" value="${p.mensagem}">
      <div class="grid sm:grid-cols-2 gap-7">
        ${campo('l-imovel', 'imovel', 'Tipo de imóvel', (id, nome) => selecao(['Apartamento', 'Casa', 'Imóvel comercial', 'Outro'])(id, nome).replace('<select', '<select data-rotulo="Tipo de imóvel"'))}
        ${campo('l-momento', 'momento', 'Em que momento está', (id, nome) => selecao(p.momentos)(id, nome).replace('<select', '<select data-rotulo="Momento"'))}
        ${p.perguntaData ? campo('l-data', 'quando', `${p.perguntaData} <span class="opc">(opcional)</span>`, texto(p.perguntaData, 'Mês ou data aproximada')) : ''}
        ${campo('l-bairro', 'bairro', 'Bairro <span class="opc">(opcional)</span>', texto('Bairro', 'Só o bairro'))}
        ${campo('l-nome', 'nome', 'Seu nome <span class="opc">(opcional)</span>', texto('Nome', 'Como você se chama?'))}
      </div>
      <button type="submit" class="btn btn-dark w-full justify-center mt-10">Enviar pelo WhatsApp</button>
      <p class="text-[12px] ink-70 text-center mt-4">Sem endereço, telefone ou e-mail. O botão só abre a conversa com a mensagem pronta.</p>
    </form>`
}

export function render ({ site, pagina: p, outras }) {
  const wa = linkWhatsapp(site, p.mensagem)
  const lista = itens => itens.map(i => `
        <li class="flex gap-4 py-4"><span class="text-terracotta" aria-hidden="true">—</span><span class="t-small ink-70">${i}</span></li>`).join('')

  return `
<section class="hero-interno relative overflow-hidden bg-darkbrown text-cream">
  <div class="relative max-w-content mx-auto px-6 lg:px-12 pt-28 pb-16 lg:pt-44 lg:pb-24 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] gap-10 lg:gap-20 items-center">
    <div>
      <p class="eyebrow !text-sand mb-4">${p.momento}</p>
      <h1 class="local-h1 font-serif text-cream mb-5">${p.titulo}</h1>
      <p class="font-serif italic text-sand text-xl lg:text-2xl leading-snug mb-4">${p.problema}</p>
      <p class="t-small lg:text-lg text-cream/85 max-w-xl mb-7">${p.beneficio}</p>
      <a href="${wa}" target="_blank" rel="noopener" class="btn btn-cream w-full sm:w-auto justify-center">${p.botao}</a>
      <p class="text-cream/70 text-xs mt-4">Abre o WhatsApp ${site.contato.whatsappExibicao} com a mensagem pronta.</p>
    </div>
    <div>${visual(p.visual)}</div>
  </div>
</section>

<section class="py-20 lg:py-28 px-6 lg:px-12">
  <div class="max-w-content mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
    ${cabecalhoSecao({ olho: 'Para quem é', titulo: 'Faz sentido <em class="text-terracotta">se você é</em>' })}
    <ul class="divide-y divide-sand/70 border-y border-sand/70 reveal">${lista(p.paraQuem)}
    </ul>
  </div>
</section>

<section class="py-20 lg:py-28 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Escopo', titulo: p.itensTitulo, classe: 'mb-12' })}
    <ol class="casc grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
      ${p.itens.map((i, n) => `
      <li class="border-t border-sand pt-5">
        <p class="font-serif italic text-lg leading-none mb-3 local-num" aria-hidden="true">${String(n + 1).padStart(2, '0')}</p>
        <h3 class="t-h3 font-serif text-darkbrown mb-2">${i.t}</h3>
        <p class="t-small ink-70">${i.d}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="py-20 lg:py-28 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Entregável', titulo: 'O que fica <em class="text-terracotta">na sua mão.</em>', classe: 'mb-12' })}
    <ul class="casc grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-sand/50 border border-sand/50">
      ${p.entregaveis.map(e => `
      <li class="bg-cream p-7 lg:p-8">
        <h3 class="t-h3 font-serif text-darkbrown mb-2">${e.t}</h3>
        <p class="t-small ink-70">${e.d}</p>
      </li>`).join('')}
    </ul>
  </div>
</section>
${p.separacao ? `
<section class="px-6 lg:px-12 pb-20 lg:pb-28">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Não confunda', titulo: 'Técnica é uma coisa. <em class="text-terracotta">Jurídica é outra.</em>', classe: 'mb-12' })}
    <div class="grid md:grid-cols-2 gap-6 reveal">
      ${[p.separacao.tecnica, p.separacao.juridica].map((c, n) => `
      <div class="${n === 0 ? 'bg-warm border-terracotta' : 'bg-cream border-sand border-dashed'} border p-8 lg:p-10">
        <p class="eyebrow mb-3">${c.quem}</p>
        <h3 class="t-h3 font-serif text-darkbrown mb-4">${c.t}</h3>
        <ul class="t-small ink-70 space-y-2">${c.itens.map(i => `<li class="flex gap-3"><span class="text-terracotta" aria-hidden="true">—</span>${i}</li>`).join('')}</ul>
      </div>`).join('')}
    </div>
  </div>
</section>` : ''}

<section class="py-20 lg:py-28 px-6 lg:px-12 bg-warm">
  <div class="max-w-content mx-auto">
    ${cabecalhoSecao({ olho: 'Como funciona', titulo: 'Passo a passo.', classe: 'mb-14' })}
    <ol class="casc grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
      ${p.passos.map((s, n) => `
      <li class="step">
        <span class="step-num mb-5" aria-hidden="true">${n + 1}</span>
        <h3 class="t-h3 font-serif text-darkbrown mb-2">${s.t}</h3>
        <p class="t-small ink-70">${s.d}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>

<section class="py-20 lg:py-28 px-6 lg:px-12">
  <div class="max-w-content mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
    ${cabecalhoSecao({ olho: 'Limites do serviço', titulo: 'O que este serviço <em class="text-terracotta">não faz.</em>' })}
    <ul class="divide-y divide-sand/70 border-y border-sand/70 reveal">${lista(p.limites)}
    </ul>
  </div>
</section>

<section id="perguntas" class="py-20 lg:py-28 px-6 lg:px-12 bg-warm">
  <div class="max-w-[960px] mx-auto">
    ${cabecalhoSecao({ olho: 'Perguntas frequentes', titulo: 'Antes de chamar.', classe: 'mb-10' })}
    <div class="divide-y divide-sand border-y border-sand">
      ${p.faq.map(f => `
      <details class="group">
        <summary class="flex items-center justify-between gap-6 py-5">
          <h3 class="font-serif text-lg lg:text-xl text-darkbrown">${f.p}</h3>
          <span class="faq-icon text-terracotta text-2xl" aria-hidden="true">+</span>
        </summary>
        <p class="t-small ink-70 pb-6 max-w-2xl">${f.r}</p>
      </details>`).join('')}
    </div>
  </div>
</section>

<section id="falar" class="py-20 lg:py-28 px-6 lg:px-12">
  <div class="max-w-content mx-auto grid lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-12 lg:gap-20 items-start">
    ${cabecalhoSecao({ olho: 'Seu caso', titulo: 'Conte em <em class="text-terracotta">poucos toques.</em>', lead: 'A mensagem já chega organizada, e a conversa começa no ponto.' })}
    ${formulario(p, site)}
  </div>
</section>

<section class="px-6 lg:px-12 pb-16">
  <div class="max-w-content mx-auto">
    <p class="eyebrow mb-6">Está em outro momento?</p>
    <ul class="grid sm:grid-cols-3 gap-px bg-sand/50 border border-sand/50">
      ${[
        ...outras.map(o => ({ olho: o.momento, t: o.titulo, r: `/${o.slug}` })),
        { olho: 'Visão geral', t: 'Vistorias e regularização', r: '/solucoes/vistoria-e-regularizacao' }
      ].map(c => `
      <li class="bg-cream">
        <a href="${c.r}" class="precisa block p-7 h-full">
          <span class="eyebrow block mb-3">${c.olho}</span>
          <span class="t-h3 font-serif text-darkbrown block">${c.t}</span>
        </a>
      </li>`).join('')}
    </ul>
  </div>
</section>

${ctaFinal(site, {
  titulo: `${p.momento}?<br><em class="text-cream/80">Fale com a Camila.</em>`,
  texto: 'Conte em que momento o imóvel está. Você entende o que faz sentido para o seu caso e recebe a proposta antes de decidir.',
  botao: p.botao,
  href: wa
})}`
}
