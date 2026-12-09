import { NAV } from './header.js'

export function footer (site) {
  const ano = new Date().getFullYear()
  return `
<footer class="bg-darkbrown text-cream pt-14 lg:pt-16 pb-8 px-6 lg:px-12">
  <div class="max-w-content mx-auto">
    <div class="grid lg:grid-cols-4 gap-12 lg:gap-10 mb-10 lg:mb-11">
      <div>
        <img src="/assets/img/marca/lockup-vertical-claro.webp" alt="${site.marca}" width="400" height="267" loading="lazy" class="w-[220px] h-auto mb-6">
        <p class="t-small text-cream/60 max-w-xs">
          ${site.posicionamento} em ${site.cidade} — para residências, empresas e imóveis de investimento.
        </p>
      </div>
      <div>
        <p class="eyebrow !text-terracotta mb-5">Navegação</p>
        <ul class="space-y-2.5 text-cream/80 t-small">
          ${NAV.map(i => `<li><a href="${i.rota}" class="hover:text-sand transition-colors">${i.rotulo}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div>
        <p class="eyebrow !text-terracotta mb-5">Contato</p>
        <ul class="space-y-2.5 text-cream/80 t-small">
          <li><a href="https://wa.me/${site.contato.whatsapp}" target="_blank" rel="noopener" class="hover:text-sand transition-colors">WhatsApp ${site.contato.whatsappExibicao}</a></li>
          <li><a href="${site.contato.instagramUrl}" target="_blank" rel="noopener" class="hover:text-sand transition-colors">@${site.contato.instagram}</a></li>
          <li>${site.cidade} · ${site.estado === 'PB' ? 'Paraíba' : site.estado}</li>
        </ul>
      </div>
      <div>
        <p class="eyebrow !text-terracotta mb-5">Filosofia</p>
        <p class="font-serif italic text-cream/85 text-lg lg:text-xl leading-relaxed">
          Projetar é compreender pessoas, transformar ideias em realidade e conduzir cada etapa
          com segurança, planejamento e excelência.
        </p>
      </div>
    </div>
    <div class="pt-6 border-t border-cream/15 flex flex-wrap items-center justify-between gap-3 text-[11px] text-cream/50 tracking-wider pr-0 lg:pr-24">
      <p>© ${ano} ${site.marca} · Todos os direitos reservados.</p>
      <p>Arquiteta e urbanista${site.registro ? ' · ' + site.registro + (site.registroNumero ? ' ' + site.registroNumero : '') : ''} · ${site.cidade}</p>
    </div>
  </div>
</footer>`
}
