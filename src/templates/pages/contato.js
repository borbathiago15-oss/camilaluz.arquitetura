import { heroInterno } from '../partials/blocos.js'

export const meta = {
  rota: '/contato',
  titulo: 'Fale com a Camila Luz | Arquitetura em João Pessoa',
  descricao: 'Conte o que o seu imóvel precisa em João Pessoa: projeto, vistoria, regularização, ambientação, compras ou implantação. A conversa começa no WhatsApp.',
  og: '/assets/img/projetos/residencial-02.webp'
}

/* Campo de seleção. Obrigatório só quando marcado — formulário curto converte mais. */
const selecao = ({ id, nome, rotulo, placeholder, opcoes, obrigatorio = false }) => `
          <div>
            <label for="${id}" class="rotulo">${rotulo}${obrigatorio ? '' : ' <span class="opc">(opcional)</span>'}</label>
            <select id="${id}" name="${nome}" class="field"${obrigatorio ? ' required' : ''}>
              <option value="">${placeholder}</option>
              ${opcoes.map(o => `<option>${o}</option>`).join('\n              ')}
            </select>
          </div>`

export function render ({ site, formulario }) {
  const wa = `https://wa.me/${site.contato.whatsapp}`
  const canal = (icone, olho, valor, href) => {
    const interno = `
          <span class="w-11 h-11 rounded-full bg-terracotta text-cream flex items-center justify-center flex-shrink-0" aria-hidden="true">${icone}</span>
          <span>
            <span class="eyebrow block text-[10px] mb-1">${olho}</span>
            <span class="font-serif text-xl text-darkbrown">${valor}</span>
          </span>`
    return href
      ? `<a href="${href}" target="_blank" rel="noopener" class="flex items-center gap-5 bg-cream p-6 hover:bg-warm transition-colors">${interno}</a>`
      : `<div class="flex items-center gap-5 bg-cream p-6">${interno}</div>`
  }

  return `
${heroInterno({
  olho: 'Contato',
  titulo: 'Vamos encontrar a melhor solução para o seu imóvel?',
  lead: 'Conte um pouco sobre o que você precisa. A Camila entende a sua necessidade e indica o melhor caminho — seja um serviço específico ou uma solução completa.',
  imagem: '/assets/img/projetos/residencial-02.webp'
})}

<section class="py-24 lg:py-32 px-6 lg:px-12">
  <div class="max-w-content mx-auto grid lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-14 lg:gap-20">
    <div class="reveal">
      <p class="eyebrow mb-4">Canais diretos</p>
      <span class="rule mb-8"></span>
      <h2 class="wipe t-h2 text-darkbrown mb-6">Fale direto com a Camila.</h2>
      <p class="t-lead ink-70 mb-10 max-w-lg">
        Você não precisa contratar um projeto completo para começar. Uma vistoria, uma consultoria
        ou a ambientação de um ambiente já é motivo suficiente para a conversa.
      </p>

      <div class="space-y-px bg-sand/50 border border-sand/50 mb-10">
        ${canal(
          '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
          'WhatsApp · atendimento direto', site.contato.whatsappExibicao,
          `${wa}?text=Ol%C3%A1%20Camila%2C%20gostaria%20de%20conversar%20sobre%20o%20meu%20im%C3%B3vel`)}
        ${canal(
          '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/></svg>',
          'Instagram · projetos toda semana', '@' + site.contato.instagram,
          site.contato.instagramUrl)}
        ${canal(
          '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
          'Atendimento', site.regiao)}
      </div>

      <div class="border border-sand/60 bg-warm p-7 mb-6">
        <p class="eyebrow mb-4 text-[10px]">Prefere ir direto ao ponto?</p>
        <p class="t-small ink-70 mb-6">
          O formulário ao lado organiza as informações para a Camila já chegar na conversa
          entendendo o seu caso. Mas se preferir, chame no WhatsApp e explique com suas palavras.
        </p>
        <a href="${wa}?text=Ol%C3%A1%20Camila%2C%20vim%20pelo%20site%20e%20gostaria%20de%20conversar" target="_blank" rel="noopener" class="btn btn-dark">Abrir conversa no WhatsApp</a>
      </div>

      <!-- No celular o visitante não escaneia a própria tela: o QR só aparece a partir do desktop. -->
      <div class="hidden lg:flex items-center gap-6 border border-sand/60 p-6">
        <img src="/assets/qr/qr-whatsapp-creme.svg" alt="QR Code para abrir a conversa no WhatsApp da Camila Luz" width="150" height="150" loading="lazy" decoding="async" class="qr-contato">
        <div>
          <p class="eyebrow mb-3 text-[10px]">Continuar no celular</p>
          <p class="t-small ink-70">
            Aponte a câmera do celular e a conversa abre direto no WhatsApp da Camila —
            sem precisar digitar o número.
          </p>
        </div>
      </div>
    </div>

    <form id="form" data-wa="${site.contato.whatsapp}" class="reveal bg-warm p-8 lg:p-12 border border-sand/60" aria-labelledby="form-titulo">
      <p class="eyebrow mb-2">Conte o que você precisa</p>
      <h3 id="form-titulo" class="font-serif text-2xl lg:text-3xl text-darkbrown mb-3">Quatro campos obrigatórios.</h3>
      <p class="t-small ink-60 mb-10">O resto é opcional — quanto mais você contar, mais objetiva é a resposta.</p>

      <div class="form-bloco">
        <p class="form-olho">01 · Sobre você</p>
        <div class="space-y-7">
          <div>
            <label for="f-nome" class="rotulo">Nome completo</label>
            <input id="f-nome" required type="text" name="nome" autocomplete="name" class="field" placeholder="Como você se chama?">
          </div>
          <div class="grid sm:grid-cols-2 gap-7">
            <div>
              <label for="f-wpp" class="rotulo">WhatsApp</label>
              <input id="f-wpp" required type="tel" inputmode="tel" name="whatsapp" autocomplete="tel" class="field" placeholder="(00) 00000-0000">
            </div>
            <div>
              <label for="f-mail" class="rotulo">E-mail <span class="opc">(opcional)</span></label>
              <input id="f-mail" type="email" name="email" autocomplete="email" class="field" placeholder="seu@email.com">
            </div>
          </div>
        </div>
      </div>

      <div class="form-bloco">
        <p class="form-olho">02 · O que você precisa</p>
        <div class="space-y-7">
${selecao({ id: 'f-formato', nome: 'formato', rotulo: 'Como podemos ajudar?', placeholder: 'Selecione o tipo de contratação', opcoes: formulario.formatos, obrigatorio: true })}
${selecao({ id: 'f-obj', nome: 'objetivo', rotulo: 'O que você precisa?', placeholder: 'Selecione o serviço', opcoes: formulario.necessidades, obrigatorio: true })}
        </div>
      </div>

      <div class="form-bloco">
        <p class="form-olho">03 · Sobre o imóvel</p>
        <div class="space-y-7">
          <div class="grid sm:grid-cols-2 gap-7">
${selecao({ id: 'f-imovel', nome: 'imovel', rotulo: 'Tipo de imóvel', placeholder: 'Selecione', opcoes: formulario.tiposImovel })}
${selecao({ id: 'f-sit', nome: 'situacao', rotulo: 'Situação do imóvel', placeholder: 'Selecione', opcoes: formulario.situacoes })}
          </div>
          <div class="grid sm:grid-cols-2 gap-7">
            <div>
              <label for="f-local" class="rotulo">Cidade e bairro <span class="opc">(opcional)</span></label>
              <input id="f-local" type="text" name="local" class="field" placeholder="João Pessoa, Altiplano">
            </div>
${selecao({ id: 'f-org', nome: 'origem', rotulo: 'Como conheceu o escritório?', placeholder: 'Selecione', opcoes: formulario.origens })}
          </div>
          <div>
            <label for="f-msg" class="rotulo">Descreva a sua necessidade</label>
            <textarea id="f-msg" required name="mensagem" rows="4" class="field resize-none" placeholder="O que está acontecendo com o imóvel, o que você quer resolver e qual o prazo que tem em mente."></textarea>
          </div>
        </div>
      </div>

      <button type="submit" class="btn btn-dark w-full justify-center mt-10">Enviar pelo WhatsApp</button>
      <p class="text-[11px] ink-60 text-center mt-4">
        O envio abre a conversa no WhatsApp da Camila com os dados organizados.
        Nada é armazenado em banco de dados, nada é enviado para terceiros.
      </p>
    </form>
  </div>
</section>`
}
