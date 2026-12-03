import { heroInterno } from '../partials/blocos.js'

export const meta = {
  rota: '/contato',
  titulo: 'Contato | Fale com a Camila Luz — Arquitetura em João Pessoa',
  descricao: 'Conte o que você precisa para o seu imóvel em João Pessoa. Resposta em até 24h pelo WhatsApp, sem compromisso.',
  og: '/assets/img/projetos/residencial-02.webp'
}

export function render ({ site, servicos }) {
  const wa = `https://wa.me/${site.contato.whatsapp}`
  return `
${heroInterno({
  olho: 'Contato',
  titulo: 'Conte o que você precisa.',
  lead: 'Descreva a situação do seu imóvel. Em até 24h você recebe uma resposta com o caminho que faz sentido — sem compromisso.',
  imagem: '/assets/img/projetos/residencial-02.webp'
})}

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-14 lg:gap-20">
    <div class="reveal">
      <p class="eyebrow mb-4">Canais diretos</p>
      <span class="rule mb-8"></span>
      <h2 class="wipe t-h2 text-darkbrown mb-6">Vamos conversar.</h2>
      <p class="t-lead ink-70 mb-12 max-w-lg">
        Atendemos um número reduzido de novos projetos por mês, para garantir presença real em cada etapa.
      </p>

      <div class="space-y-px bg-sand/50 border border-sand/50">
        <a href="${wa}?text=Ol%C3%A1%20Camila%2C%20gostaria%20de%20conversar%20sobre%20o%20meu%20im%C3%B3vel" target="_blank" rel="noopener" class="flex items-center gap-5 bg-cream p-6 hover:bg-warm transition-colors">
          <span class="w-11 h-11 rounded-full bg-terracotta text-cream flex items-center justify-center flex-shrink-0">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          </span>
          <span>
            <span class="eyebrow block text-[10px] mb-1">WhatsApp · atendimento direto</span>
            <span class="font-serif text-xl text-darkbrown">${site.contato.whatsappExibicao}</span>
          </span>
        </a>
        <a href="${site.contato.instagramUrl}" target="_blank" rel="noopener" class="flex items-center gap-5 bg-cream p-6 hover:bg-warm transition-colors">
          <span class="w-11 h-11 rounded-full bg-terracotta text-cream flex items-center justify-center flex-shrink-0">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/></svg>
          </span>
          <span>
            <span class="eyebrow block text-[10px] mb-1">Instagram · projetos toda semana</span>
            <span class="font-serif text-xl text-darkbrown">@${site.contato.instagram}</span>
          </span>
        </a>
        <div class="flex items-center gap-5 bg-cream p-6">
          <span class="w-11 h-11 rounded-full bg-terracotta text-cream flex items-center justify-center flex-shrink-0">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </span>
          <span>
            <span class="eyebrow block text-[10px] mb-1">Atendimento</span>
            <span class="font-serif text-xl text-darkbrown">${site.regiao}</span>
          </span>
        </div>
      </div>
    </div>

    <form id="form" class="reveal bg-warm p-8 lg:p-12 border border-sand/60">
      <p class="eyebrow mb-2">Conte sobre o seu imóvel</p>
      <h3 class="font-serif text-2xl lg:text-3xl text-darkbrown mb-8">Resposta em até 24h.</h3>
      <div class="space-y-7">
        <div>
          <label for="f-nome" class="eyebrow block mb-2 text-[10px]">Nome completo</label>
          <input id="f-nome" required type="text" name="nome" autocomplete="name" class="field" placeholder="Como você se chama?">
        </div>
        <div class="grid sm:grid-cols-2 gap-7">
          <div>
            <label for="f-wpp" class="eyebrow block mb-2 text-[10px]">WhatsApp</label>
            <input id="f-wpp" required type="tel" name="whatsapp" autocomplete="tel" class="field" placeholder="(00) 00000-0000">
          </div>
          <div>
            <label for="f-mail" class="eyebrow block mb-2 text-[10px]">E-mail</label>
            <input id="f-mail" required type="email" name="email" autocomplete="email" class="field" placeholder="seu@email.com">
          </div>
        </div>
        <div>
          <label for="f-obj" class="eyebrow block mb-2 text-[10px]">O que você precisa</label>
          <select id="f-obj" required name="objetivo" class="field">
            <option value="">Selecione a solução</option>
            ${servicos.map(s => `<option>${s.nome}</option>`).join('\n            ')}
            <option>Ainda não sei — preciso de orientação</option>
          </select>
        </div>
        <div>
          <label for="f-org" class="eyebrow block mb-2 text-[10px]">Como conheceu o escritório?</label>
          <select id="f-org" name="origem" class="field">
            <option value="">Selecione (opcional)</option>
            <option>Instagram</option><option>Indicação</option><option>Google</option>
            <option>Cartão / QR Code</option><option>Outro</option>
          </select>
        </div>
        <div>
          <label for="f-msg" class="eyebrow block mb-2 text-[10px]">Sobre o imóvel</label>
          <textarea id="f-msg" required name="mensagem" rows="3" class="field resize-none" placeholder="Bairro, metragem, prazo — qualquer informação útil."></textarea>
        </div>
      </div>
      <button type="submit" class="btn btn-dark w-full justify-center mt-9">Enviar pelo WhatsApp</button>
      <p class="text-[11px] ink-60 text-center mt-4">
        Sua mensagem abre uma conversa no WhatsApp da Camila. Sem armazenamento, sem spam.
      </p>
    </form>
  </div>
</section>`
}
