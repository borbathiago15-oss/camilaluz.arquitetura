export const NAV = [
  { rota: '/solucoes', rotulo: 'Soluções' },
  { rota: '/como-trabalhamos', rotulo: 'Como trabalhamos' },
  { rota: '/projetos', rotulo: 'Projetos' },
  { rota: '/sobre', rotulo: 'Sobre' },
  { rota: '/contato', rotulo: 'Contato' }
]

export function header (site, rotaAtual) {
  const item = (i, cls) => {
    const ativo = rotaAtual === i.rota || (rotaAtual.startsWith(i.rota) && i.rota !== '/')
    return `<a href="${i.rota}" class="${cls}"${ativo ? ' aria-current="page"' : ''}>${i.rotulo}</a>`
  }
  return `
<header id="nav" class="fixed top-0 inset-x-0 z-50">
  <div class="max-w-content mx-auto px-6 lg:px-12 flex items-center justify-between py-4 lg:py-5">
    <a href="/" class="flex items-center gap-3.5" aria-label="${site.marca} — página inicial">
      <img src="/assets/img/marca/monograma-cobre.webp" alt="${site.marca}" width="185" height="130" class="h-9 lg:h-10 w-auto logo-dark">
      <img src="/assets/img/marca/monograma-claro.webp" alt="" aria-hidden="true" width="185" height="130" class="h-9 lg:h-10 w-auto logo-light">
      <span class="hidden sm:block leading-none">
        <span class="nav-brand block font-serif text-[17px] text-darkbrown tracking-[.24em]">CAMILA LUZ</span>
        <span class="nav-sub block text-[9px] tracking-[.32em] uppercase text-terracotta mt-1">${site.assinatura}</span>
      </span>
    </a>
    <nav class="hidden xl:flex items-center gap-8" aria-label="Navegação principal">
      ${NAV.map(i => item(i, 'nav-link')).join('\n      ')}
    </nav>
    <div class="flex items-center gap-3">
      <a href="/contato" class="btn btn-dark btn-nav !py-3 !px-5 !text-[10px]">Fale com a Camila</a>
      <button id="menu-btn" class="xl:hidden menu-icon text-darkbrown" aria-label="Abrir menu" aria-expanded="false" aria-controls="drawer">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8h16M4 16h16"/></svg>
      </button>
    </div>
  </div>
</header>

<div id="drawer-back" class="drawer-back"></div>
<aside id="drawer" class="drawer" aria-label="Menu de navegação" aria-hidden="true">
  <button id="drawer-close" class="absolute top-6 right-6 text-darkbrown" aria-label="Fechar menu">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M6 18L18 6"/></svg>
  </button>
  <img src="/assets/img/marca/lockup-vertical-cobre.webp" alt="${site.marca}" width="420" height="280" class="w-[190px] h-auto mb-9">
  <nav class="flex flex-col" aria-label="Navegação mobile">
    ${NAV.map(i => item(i, 'drawer-link')).join('\n    ')}
  </nav>
  <a href="/contato" class="btn btn-dark w-full justify-center mt-8">Fale com a Camila</a>
  <div class="mt-8 pt-6 border-t border-sand/60">
    <p class="eyebrow text-[9px] mb-2">Atendimento direto</p>
    <a href="https://wa.me/${site.contato.whatsapp}" target="_blank" rel="noopener" class="font-serif text-xl text-darkbrown">${site.contato.whatsappExibicao}</a>
    <a href="${site.contato.instagramUrl}" target="_blank" rel="noopener" class="block text-sm ink-60 mt-2">@${site.contato.instagram}</a>
  </div>
</aside>`
}
