export const linkWhatsapp = (site, texto) =>
  `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(texto)}`

/* Botão fixo. Nas páginas com mensagem própria vira, no celular, uma barra com o texto do serviço. */
export function whatsappFlutuante (site, wa) {
  const mensagem = wa ? wa.mensagem : 'Olá Camila, vim pelo site e gostaria de conversar'
  return `
<div class="fw${wa ? ' fw-barra' : ''}">
  <a href="${linkWhatsapp(site, mensagem)}" target="_blank" rel="noopener" aria-label="${wa ? wa.rotulo + ' pelo WhatsApp' : 'Falar no WhatsApp'}">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 6.32A8.78 8.78 0 0 0 12.06 4a8.83 8.83 0 0 0-7.63 13.24L4 21.5l4.4-1.15a8.78 8.78 0 0 0 4.21 1.07h.01a8.83 8.83 0 0 0 8.83-8.82 8.78 8.78 0 0 0-3.85-7.28z"/></svg>${wa ? `
    <span class="fw-rotulo">${wa.rotulo}</span>` : ''}
  </a>
</div>`
}
