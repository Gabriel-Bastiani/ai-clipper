// "Veja por dentro": a fila de telas dá a volta sem fim, anda sozinha devagar e pode ser puxada com o mouse ou o dedo.
const caixa = document.querySelector<HTMLElement>('#tira')!
const fila = caixa.querySelector<HTMLElement>('ul')!
const dlg = document.querySelector<HTMLDialogElement>('.zoom')!
const pausa = document.querySelector<HTMLButtonElement>('#pausa')!
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
const PASSO = 30  // pixels por segundo quando anda sozinha

// cópias da fila, só para o olho: uma antes da verdadeira e quantas a largura pedir depois. Assim há tela dos dois lados em qualquer ponto da volta.
const telas = [...fila.children] as HTMLElement[], n = telas.length
const copia = () => telas.map((t) => {
  const c = t.cloneNode(true) as HTMLElement
  c.setAttribute('aria-hidden', 'true')
  c.querySelector('button')!.tabIndex = -1
  return c
})
fila.prepend(...copia())
fila.append(...copia())
caixa.classList.add('gira')
let volta = 0, x = 0, vel = 0, alvo: number | null = null, antes = 0, visivel = false, parada = calmo, foco = false
let puxa: { id: number; x: number; t: number; andou: number } | null = null
const mede = () => {
  volta = telas[0].offsetLeft - (fila.children[0] as HTMLElement).offsetLeft
  while (volta && fila.scrollWidth < volta * 2 + caixa.clientWidth) fila.append(...copia())
}
mede(); addEventListener('resize', mede)

function quadro(t: number) {
  const dt = Math.min(0.05, (t - antes) / 1000 || 0)
  antes = t
  if (!puxa) {
    if (alvo !== null) { const d = alvo - x; x += d * Math.min(1, dt * 9); if (Math.abs(d) < 0.5) { x = alvo; alvo = null } }
    else {
      vel *= Math.exp(-dt * 2.6)  // solta e desliza até parar
      if (Math.abs(vel) < 4) vel = 0
      x += (vel || (parada || foco || dlg.open ? 0 : -PASSO)) * dt
    }
  }
  const k = Math.floor(-x / volta) * volta  // passou da volta: recomeça no mesmo desenho
  if (k) { x += k; if (alvo !== null) alvo += k }
  fila.style.transform = `translate3d(${(x - volta).toFixed(2)}px,0,0)`
  if (visivel) requestAnimationFrame(quadro)
}
new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !visivel) { visivel = v; antes = performance.now(); requestAnimationFrame(quadro) } visivel = v }).observe(caixa)

// carrega todas as telas um pouco antes de a fila aparecer: nenhuma entra em branco pela borda
const cedo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { cedo.disconnect(); fila.querySelectorAll('img').forEach((i) => { i.loading = 'eager' }) } }, { rootMargin: '800px 0px' })
cedo.observe(caixa)

caixa.addEventListener('pointerdown', (e) => {
  if (e.button) return
  puxa = { id: e.pointerId, x: e.clientX, t: performance.now(), andou: 0 }; vel = 0; alvo = null
})
addEventListener('pointermove', (e) => {
  if (!puxa || e.pointerId !== puxa.id) return
  const d = e.clientX - puxa.x, t = performance.now()
  puxa.andou += Math.abs(d)
  if (puxa.andou > 6) { caixa.classList.add('puxando'); caixa.setPointerCapture?.(e.pointerId) }
  x += d
  vel = vel * 0.6 + (d / Math.max(8, t - puxa.t)) * 1000 * 0.4
  puxa.x = e.clientX; puxa.t = t
})
let arrastou = false
const solta = (e: PointerEvent) => {
  if (!puxa || e.pointerId !== puxa.id) return
  arrastou = puxa.andou > 6
  if (performance.now() - puxa.t > 90 || calmo) vel = 0  // parou o dedo antes de soltar
  puxa = null; caixa.classList.remove('puxando')
}
addEventListener('pointerup', solta); addEventListener('pointercancel', solta)

// clicar abre a tela grande; puxar não conta como clique
caixa.addEventListener('click', (e) => {
  if (arrastou && e.detail) { arrastou = false; e.preventDefault(); return }
  arrastou = false
  let b = (e.target as HTMLElement).closest<HTMLElement>('.shot')
  if (!b && e.detail) b = document.elementsFromPoint(e.clientX, e.clientY).map((q) => q.closest<HTMLElement>('.shot')).find(Boolean) ?? null
  if (!b) return
  const big = dlg.querySelector('img')!
  big.src = b.querySelector('img')!.src; big.alt = b.nextElementSibling?.textContent ?? ''; dlg.showModal()
})
dlg.addEventListener('click', (e) => { if (e.target !== dlg.querySelector('img')) dlg.close() })
// pelo teclado: para e traz a tela em foco para a frente
fila.addEventListener('focusin', (e) => {
  const b = e.target as HTMLElement
  if (!b.matches(':focus-visible')) return
  foco = true; vel = 0; alvo = -(b.closest('li')!.offsetLeft - telas[0].offsetLeft); caixa.scrollLeft = 0
})
fila.addEventListener('focusout', () => { foco = false })
document.querySelectorAll<HTMLElement>('.vai').forEach((b) => b.addEventListener('click', () => {
  const w = telas[1].offsetLeft - telas[0].offsetLeft
  vel = 0; alvo = (Math.round((alvo ?? x) / w) - Number(b.dataset.d)) * w
}))
const mostra = () => { pausa.setAttribute('aria-label', parada ? pausa.dataset.toca! : pausa.dataset.para!); pausa.dataset.parada = String(parada) }
pausa.addEventListener('click', () => { parada = !parada; mostra() }); mostra()
export {}
