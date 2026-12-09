/* ===================================================================
   Marcas de entrada — desenhos de linha da própria identidade.
   Traço de 1.1 no mesmo grid de 32, sem preenchimento e sem ponta
   arredondada: o mesmo gesto do monograma e das réguas do site.
   Não são ícones de biblioteca e não substituem foto de projeto.
   =================================================================== */
const D = {
  /* vistoria de recebimento — a chave do imóvel novo */
  chave: `<circle cx="10.5" cy="21.5" r="4.5"/><path d="M13.7 18.3 25 7"/><path d="M21 11l2.6 2.6"/><path d="M24 8l2.6 2.6"/>`,
  /* projeto — planta baixa com parede interna e giro de porta */
  planta: `<rect x="5" y="7" width="22" height="18"/><path d="M16 7v7"/><path d="M16 25v-5"/><path d="M16 20h6"/><path d="M22 20A6 6 0 0 0 16 14"/>`,
  /* ambientação — o mobiliário que sai com você */
  poltrona: `<path d="M7.5 15.5v-3a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v3"/><path d="M5.5 15.5h21v6h-21z"/><path d="M8 21.5v3"/><path d="M24 21.5v3"/><path d="M9.5 15.5v-3"/><path d="M22.5 15.5v-3"/>`,
  /* gestão de implantação — o cronograma conduzido por alguém */
  cronograma: `<path d="M6.5 5.5v21h21"/><path d="M10 10.5h13"/><path d="M10 16h8.5"/><path d="M10 21.5h11"/>`,
  /* locação e temporada — o imóvel que passa a render */
  rendimento: `<path d="M6 26.5V15l6.5-5 6.5 5v11.5z"/><path d="M10.5 26.5v-5h4v5"/><path d="M21 25.5 27 19.5"/><path d="M22.6 19.5H27V24"/>`,
  /* regularização — documento com carimbo */
  carimbo: `<path d="M8.5 4.5h10l5 5v18h-15z"/><path d="M18.5 4.5v5h5"/><path d="M11.5 13.5h5"/><path d="M11.5 17.5h8"/><circle cx="19.5" cy="22" r="3.5"/>`,
  /* corporativo — dois volumes e a malha de aberturas */
  corporativo: `<path d="M5.5 26.5v-20h11v20"/><path d="M16.5 26.5v-12h10v12"/><path d="M9 11h4"/><path d="M9 16h4"/><path d="M9 21h4"/><path d="M20 19h3.5"/>`,
  /* orientação — o norte antes de decidir */
  bussola: `<circle cx="16" cy="16" r="11"/><path d="M20.5 11.5 18 18l-6.5 2.5L14 14z"/>`
}

export function marca (nome) {
  const d = D[nome]
  if (!d) return ''
  return `<svg class="marca-entrada" viewBox="0 0 32 32" width="42" height="42" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true" focusable="false">${d}</svg>`
}
