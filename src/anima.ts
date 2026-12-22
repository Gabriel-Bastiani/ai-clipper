// Movimento do site: o topo pega a cor da parte que está embaixo dele e cada parte entra quando chega na tela.
// Quem pediu menos movimento no sistema (ou está sem JavaScript) vê tudo parado e visível: a classe `anima` nem entra no <html>.
const html = document.documentElement
const calmo = !html.classList.contains('anima')

// ---- topo com a cor de cada parte ----
const topo = document.querySelector<HTMLElement>('.top')!
const tema = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
const partes = [...document.querySelectorAll<HTMLElement>('main > :not(.stripe):not(script):not(style), body > footer')]
  .map((el) => { const c = getComputedStyle(el); return { el, fundo: c.backgroundColor === 'rgba(0, 0, 0, 0)' ? '#fff' : c.backgroundColor, letra: c.color } })
let atual = ''
function pinta() {
  const y = topo.offsetHeight / 2
  let p = partes[0]
  for (const x of partes) if (x.el.getBoundingClientRect().top <= y) p = x
  if (p.fundo === atual) return
  atual = p.fundo
  topo.style.setProperty('--topo', p.fundo)
  topo.style.setProperty('--topo-letra', p.letra)
  tema?.setAttribute('content', p.fundo)
}

// ---- o que anda junto com a rolagem: a listra da claquete e o Maestro da abertura ----
let pedido = 0
function rola() {
  pedido = 0
  pinta()
  if (!calmo) html.style.setProperty('--y', String(Math.round(scrollY)))
}
addEventListener('scroll', () => { pedido ||= requestAnimationFrame(rola) }, { passive: true })
addEventListener('resize', rola)
rola()

// ---- entradas: cada bloco aparece uma vez, quando chega na tela ----
if (!calmo) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    const el = e.target as HTMLElement
    io.unobserve(el)
    el.classList.add('visto')
    setTimeout(() => { el.removeAttribute('data-r'); el.removeAttribute('data-cascata'); el.classList.remove('visto') }, 2400)  // terminou: devolve as transições normais
  }), { rootMargin: '0px 0px -14% 0px', threshold: 0.12 })
  document.querySelectorAll('[data-r], [data-cascata]').forEach((el) => io.observe(el))
}
