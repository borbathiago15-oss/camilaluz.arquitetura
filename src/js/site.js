/* ===================================================================
   Camila Luz Arquitetura — comportamento do site
   Tudo em transform/opacity, com rAF e IntersectionObserver.
   Desliga por completo sob prefers-reduced-motion.
   =================================================================== */
(function () {
  const REDUZIR = matchMedia('(prefers-reduced-motion: reduce)').matches
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]

  /* ---------------- navbar ---------------- */
  const nav = $('#nav')
  const hero = $('#home')
  /* o hero escuro das páginas internas também exige o menu em versão clara */
  const topoEscuro = hero || $('.hero-interno')
  const barra = $('#progress')

  function atualizarNav () {
    if (!nav) return
    const limite = topoEscuro ? topoEscuro.offsetHeight - 90 : 10
    const passou = scrollY > limite
    nav.classList.toggle('scrolled', passou)
    nav.classList.toggle('over-hero', !passou && !!topoEscuro)
  }

  /* O cabeçalho é fixo: no fim da página ele cobria o título do bloco verde.
     Na descida ele recolhe; volta ao primeiro gesto de subida ou perto do topo. */
  let ultimoY = scrollY
  function recolherNav () {
    if (!nav) return
    const y = Math.max(0, scrollY)
    if (Math.abs(y - ultimoY) < 5) return
    const descendo = y > ultimoY
    ultimoY = y
    if (descendo && y > 420 && !document.body.classList.contains('locked')) nav.classList.add('recolhido')
    else if (!descendo || y < 160) nav.classList.remove('recolhido')
  }
  let navPendente = false
  addEventListener('scroll', () => {
    if (navPendente) return
    navPendente = true
    requestAnimationFrame(() => { navPendente = false; atualizarNav(); recolherNav() })
  }, { passive: true })
  atualizarNav()

  /* ---------------- menu lateral ---------------- */
  const drawer = $('#drawer')
  const fundo = $('#drawer-back')
  const btnMenu = $('#menu-btn')
  function abrirMenu () {
    nav && nav.classList.remove('recolhido')
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false')
    fundo.classList.add('active'); btnMenu.setAttribute('aria-expanded', 'true')
    document.body.classList.add('locked')
  }
  function fecharMenu () {
    drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true')
    fundo.classList.remove('active'); btnMenu.setAttribute('aria-expanded', 'false')
    document.body.classList.remove('locked')
  }
  if (btnMenu) {
    btnMenu.addEventListener('click', abrirMenu)
    fundo.addEventListener('click', fecharMenu)
    $('#drawer-close').addEventListener('click', fecharMenu)
    $$('#drawer a').forEach(a => a.addEventListener('click', fecharMenu))
  }

  /* ---------------- galeria (lightbox) ---------------- */
  const lb = $('#lightbox')
  let galeria = [], indice = 0, focoAnterior = null

  function abrirGaleria (imagens, titulo) {
    if (!lb || !imagens.length) return
    focoAnterior = document.activeElement
    galeria = imagens; indice = 0
    $('#lb-title').textContent = `${titulo} · ${imagens.length} ${imagens.length > 1 ? 'fotos' : 'foto'}`
    desenharGaleria()
    lb.classList.add('active'); document.body.classList.add('locked')
    lb.querySelector('.lb-close').focus()
  }
  function fecharGaleria () {
    lb.classList.remove('active'); document.body.classList.remove('locked')
    if (focoAnterior) focoAnterior.focus()
  }
  function desenharGaleria () {
    $('#lb-img').src = galeria[indice]
    $('#lb-counter').textContent = `${indice + 1} / ${galeria.length}`
    const th = $('#lb-thumbs'); th.innerHTML = ''
    galeria.forEach((src, i) => {
      const t = document.createElement('img')
      t.src = src; t.alt = `Miniatura ${i + 1}`
      t.className = 'lb-thumb' + (i === indice ? ' active' : '')
      t.onclick = () => { indice = i; desenharGaleria() }
      th.appendChild(t)
    })
  }
  const proxima = () => { indice = (indice + 1) % galeria.length; desenharGaleria() }
  const anterior = () => { indice = (indice - 1 + galeria.length) % galeria.length; desenharGaleria() }

  if (lb) {
    lb.querySelector('.lb-close').addEventListener('click', fecharGaleria)
    lb.querySelector('.lb-next').addEventListener('click', proxima)
    lb.querySelector('.lb-prev').addEventListener('click', anterior)
    lb.addEventListener('click', e => { if (e.target === lb) fecharGaleria() })
    let toqueX = null
    lb.addEventListener('touchstart', e => { toqueX = e.changedTouches[0].clientX }, { passive: true })
    lb.addEventListener('touchend', e => {
      if (toqueX === null) return
      const dx = e.changedTouches[0].clientX - toqueX
      if (Math.abs(dx) > 55) dx < 0 ? proxima() : anterior()
      toqueX = null
    }, { passive: true })
    $$('[data-galeria]').forEach(b => b.addEventListener('click', () => {
      abrirGaleria(JSON.parse(b.dataset.galeria), b.dataset.titulo || 'Projeto')
    }))
  }

  document.addEventListener('keydown', e => {
    if (lb && lb.classList.contains('active')) {
      if (e.key === 'Escape') fecharGaleria()
      if (e.key === 'ArrowRight') proxima()
      if (e.key === 'ArrowLeft') anterior()
      return
    }
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) fecharMenu()
  })

  /* ---------------- filtro do portfólio ---------------- */
  $$('.pf-tab').forEach(btn => btn.addEventListener('click', () => {
    const cat = btn.dataset.filter
    $$('.pf-tab').forEach(b => b.classList.toggle('active', b === btn))
    $$('[data-grupo]').forEach(g => { g.style.display = (cat === 'all' || g.dataset.grupo === cat) ? '' : 'none' })
  }))

  /* ---------------- formulário → WhatsApp ---------------- */
  /* Monta uma mensagem legível e ignora o que ficou em branco.
     Nada é armazenado: o envio abre direto a conversa no WhatsApp. */
  const form = $('#form')
  if (form) form.addEventListener('submit', e => {
    e.preventDefault()
    const fd = new FormData(form)
    const v = k => (fd.get(k) || '').toString().trim()
    const linhas = ['Olá Camila, vim pelo site.', '']
    const campo = (rotulo, valor) => { if (valor) linhas.push('*' + rotulo + ':* ' + valor) }

    campo('Nome', v('nome'))
    campo('WhatsApp', v('whatsapp'))
    campo('E-mail', v('email'))
    linhas.push('')
    campo('Como posso ajudar', v('formato'))
    campo('Preciso de', v('objetivo'))
    linhas.push('')
    campo('Tipo de imóvel', v('imovel'))
    campo('Situação do imóvel', v('situacao'))
    campo('Cidade e bairro', v('local'))
    campo('Como conheci o escritório', v('origem'))
    if (v('mensagem')) linhas.push('', '*Sobre a necessidade:*', v('mensagem'))

    const numero = form.dataset.wa
    if (!numero) return
    window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener')
  })

  /* ---------------- formulário curto das páginas de serviço ---------------- */
  $$('form[data-wa-rapido]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault()
    const linhas = [f.dataset.intro, '']
    $$('[data-rotulo]', f).forEach(c => {
      const v = c.value.trim()
      if (v) linhas.push('*' + c.dataset.rotulo + ':* ' + v)
    })
    window.open('https://wa.me/' + f.dataset.waRapido + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener')
  }))

  /* ---------------- títulos palavra a palavra ---------------- */
  function palavrear (raiz) {
    const nos = []
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) if (w.currentNode.nodeValue.trim()) nos.push(w.currentNode)
    let i = 0
    nos.forEach(no => {
      const frag = document.createDocumentFragment()
      no.nodeValue.split(/(\s+)/).forEach(p => {
        if (!p.trim()) { frag.appendChild(document.createTextNode(p)); return }
        const fora = document.createElement('span'); fora.className = 'pal'
        const dentro = document.createElement('i'); dentro.textContent = p
        dentro.style.transitionDelay = (i * 55) + 'ms'; i++
        fora.appendChild(dentro); frag.appendChild(fora)
      })
      no.parentNode.replaceChild(frag, no)
    })
  }
  if (!REDUZIR) $$('h2.wipe').forEach(h => { h.classList.remove('wipe'); h.classList.add('titulo'); palavrear(h) })

  /* ---------------- entrada em cena ---------------- */
  $$('.casc').forEach(c => [...c.children].forEach((f, i) => f.style.setProperty('--i', i)))

  const contar = el => {
    if (REDUZIR) return
    const alvo = parseFloat(el.dataset.count)
    const pre = el.dataset.pre || '', pos = el.dataset.pos || ''
    /* No hero o número já está escrito no HTML e tem de continuar legível:
       a contagem parte de perto do alvo e é curta, nunca de "0". */
    const noHero = !!el.closest('#home')
    const base = noHero ? alvo * 0.58 : 0
    const dur = noHero ? 1100 : 2200
    const t0 = performance.now()
    const passo = t => {
      const p = Math.max(0, Math.min(1, (t - t0) / dur))
      const v = base + (alvo - base) * (1 - Math.pow(1 - p, 4))
      el.textContent = pre + Math.round(v).toLocaleString('pt-BR') + pos
      if (p < 1) requestAnimationFrame(passo)
    }
    requestAnimationFrame(passo)
  }

  const io = new IntersectionObserver((es, obs) => {
    es.forEach(e => {
      if (!e.isIntersecting) return
      e.target.classList.add('visible')
      if (e.target.dataset.count) contar(e.target)
      obs.unobserve(e.target)
    })
  }, { threshold: 0.05, rootMargin: '0px 0px -5% 0px' })
  $$('.reveal, .titulo, .casc, #linha-metodo, [data-count]').forEach(el => io.observe(el))

  const ioImg = new IntersectionObserver((es, obs) => {
    es.forEach((e, n) => {
      if (!e.isIntersecting) return
      setTimeout(() => e.target.classList.add('aberta'), n * 110)
      obs.unobserve(e.target)
    })
  }, { threshold: 0.14, rootMargin: '0px 0px -4% 0px' })
  $$('.media').forEach(el => ioImg.observe(el))

  /* ---------------- lista de soluções: imagem segue o cursor ---------------- */
  const palco = $('.sol-palco')
  if (palco) {
    const fotos = $$('[data-palco]', palco)
    const legenda = $('[data-legenda]', palco)
    const resumos = $$('.sol-resumo').map(e => e.textContent)
    let atual = 0
    const mostrar = i => {
      if (i === atual) return
      fotos[atual].classList.remove('ativa')
      fotos[i].classList.add('ativa')
      if (legenda && resumos[i]) legenda.textContent = resumos[i]
      atual = i
    }
    $$('.sol-item').forEach(a => {
      const i = +a.dataset.sol
      a.addEventListener('pointerenter', () => mostrar(i))
      a.addEventListener('focus', () => mostrar(i))
    })
  }

  /* ---------------- barras do painel ilustrativo ---------------- */
  const paineis = $$('.painel')
  if (paineis.length) {
    const encher = raiz => $$('.painel-barra', raiz).forEach((b, n) =>
      setTimeout(() => b.classList.add('cheia'), REDUZIR ? 0 : 120 + n * 140))
    if (REDUZIR) paineis.forEach(encher)
    else {
      const ioBar = new IntersectionObserver((es, obs) => {
        es.forEach(e => { if (!e.isIntersecting) return; encher(e.target); obs.unobserve(e.target) })
      }, { threshold: 0.2 })
      paineis.forEach(el => ioBar.observe(el))
    }
  }

  /* ---------------- antes / depois ---------------- */
  const ba = $('#ba1')
  if (ba) {
    const depois = ba.querySelector('.ba-img-after')
    const alca = ba.querySelector('.ba-handle')
    const por = p => { depois.style.clipPath = `inset(0 ${100 - p}% 0 0)`; alca.style.left = p + '%' }
    let ativo = false
    const mover = x => { const r = ba.getBoundingClientRect(); por(Math.max(0, Math.min(100, (x - r.left) / r.width * 100))) }
    ba.addEventListener('mousedown', e => { ativo = true; mover(e.clientX) })
    ba.addEventListener('mousemove', e => { if (ativo) mover(e.clientX) })
    addEventListener('mouseup', () => { ativo = false })
    ba.addEventListener('touchstart', e => { ativo = true; mover(e.touches[0].clientX) }, { passive: true })
    ba.addEventListener('touchmove', e => { if (ativo) mover(e.touches[0].clientX) }, { passive: true })
    addEventListener('touchend', () => { ativo = false })

    if (!REDUZIR) {
      const obs = new IntersectionObserver((es, o) => {
        if (!es[0].isIntersecting) return
        o.disconnect(); ba.classList.add('visto', 'demo')
        ;[[86, 700], [22, 2300], [50, 3900]].forEach(([p, ms]) => setTimeout(() => por(p), ms))
        setTimeout(() => ba.classList.remove('demo'), 5600)
      }, { threshold: 0.45 })
      obs.observe(ba)
    }
  }

  /* ---------------- parallax ---------------- */
  if (REDUZIR) { atualizarNav(); return }

  function envolver (sel) {
    $$(sel).forEach(img => {
      if (img.parentElement.classList.contains('par-wrap')) return
      const w = document.createElement('span'); w.className = 'par-wrap'
      img.parentNode.insertBefore(w, img); w.appendChild(img)
      img.classList.remove('w-full', 'h-full')
    })
  }
  envolver('.media > img')

  const alvos = []
  $$('.media > .par-wrap').forEach(el => alvos.push({ el, k: 'p', s: 12 }))
  $$('.marca-dagua').forEach((el, i) => alvos.push({ el, k: 'drift', s: 60 + i * 25 }))
  $$('.bg-sage').forEach(el => alvos.push({ el, k: 'float' }))
  $$('.area-card .media, .card .media').forEach(el => alvos.push({ el, k: 'sombra' }))

  const heroMedia = $('#hero-media')
  const heroConteudo = $('#hero-conteudo')
  let pendente = false
  const agendar = () => { if (!pendente) { pendente = true; requestAnimationFrame(desenhar) } }

  function desenhar () {
    pendente = false
    const vh = innerHeight
    atualizarNav()

    if (heroMedia && hero) {
      const y = scrollY, h = hero.offsetHeight || vh, t = Math.min(1, y / h)
      heroMedia.style.transform = `translate3d(0,${(y * 0.32).toFixed(1)}px,0) scale(${(1.14 + t * 0.08).toFixed(3)})`
      if (heroConteudo) {
        heroConteudo.style.transform = `translate3d(0,${(y * 0.16).toFixed(1)}px,0)`
        heroConteudo.style.opacity = Math.max(0, 1 - t * 1.45).toFixed(3)
      }
    }
    if (barra) {
      const max = document.documentElement.scrollHeight - vh
      barra.style.transform = `scaleX(${max > 0 ? (scrollY / max).toFixed(4) : 0})`
    }
    for (const o of alvos) {
      const r = o.el.getBoundingClientRect()
      if (r.bottom < -240 || r.top > vh + 240) continue
      const c = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)
      if (o.k === 'p') o.el.style.transform = `translate3d(0,${(c * o.s).toFixed(2)}%,0)`
      else if (o.k === 'float') o.el.style.transform = `translate3d(0,${(c * -22).toFixed(1)}px,0)`
      else if (o.k === 'drift') o.el.style.transform = `translate3d(0,${(c * -o.s).toFixed(1)}px,0)`
      else if (o.k === 'sombra') {
        const e = Math.max(0, Math.min(1, 1 - Math.abs(c)))
        o.el.style.setProperty('--sombra', `0 ${(24 + e * 30).toFixed(0)}px ${(58 + e * 34).toFixed(0)}px -34px rgba(60,28,5,${(0.42 + e * 0.22).toFixed(2)})`)
      }
    }
  }

  addEventListener('scroll', agendar, { passive: true })
  addEventListener('resize', agendar)
  desenhar()

  /* o hero não espera mais por este script: a entrada é animação de CSS */

  /* inclinação 3D nos cartões */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('.tilt').forEach(card => {
      card.addEventListener('pointermove', ev => {
        const r = card.getBoundingClientRect()
        const px = (ev.clientX - r.left) / r.width - 0.5
        const py = (ev.clientY - r.top) / r.height - 0.5
        card.classList.add('tilting')
        card.style.transform = `perspective(1100px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg) translate3d(0,-6px,0)`
      })
      card.addEventListener('pointerleave', () => { card.classList.remove('tilting'); card.style.transform = '' })
    })
  }
})()
