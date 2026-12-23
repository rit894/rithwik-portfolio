import { music } from './music.js'

function soundControl(button, on) {
  const Context = window.AudioContext || window.webkitAudioContext
  if (!Context) {
    button.hidden = true
    return () => {}
  }
  const label = button.querySelector('.sound-text')
  const tour = document.getElementById('tour')
  let ctx, player, suspendTimer
  let enabled = false, muted = false

  function setEnabled(value) {
    enabled = value
    button.setAttribute('aria-pressed', String(enabled))
    if (label) label.textContent = enabled ? 'Music on' : 'Music off'
    tour.title = muted ? 'Play tour without music' : 'Play tour with music'
  }

  async function sync() {
    clearTimeout(suspendTimer)
    if (!ctx || ctx.state === 'closed') return
    const {gain}=player
    try {
      gain.cancelScheduledValues(ctx.currentTime)
      if (document.hidden) {
        player.stop()
        gain.setValueAtTime(0, ctx.currentTime)
        await ctx.suspend()
      } else if (enabled) {
        player.start()
        gain.setTargetAtTime(.72, ctx.currentTime, .045)
        await ctx.resume()
      } else {
        player.stop()
        gain.setTargetAtTime(0, ctx.currentTime, .035)
        suspendTimer = setTimeout(() => ctx.suspend().catch(() => {}), 250)
      }
    } catch {
      player.stop()
      setEnabled(false)
      gain.value = 0
    }
  }

  setEnabled(false)
  function toggle() {
    if (!ctx) {
      try {
        ctx = new Context()
        player = music(ctx)
      } catch {
        ctx?.close().catch(() => {})
        ctx = null
        button.hidden = true
        return
      }
    }
    setEnabled(!enabled)
    sync()
  }
  on(button, 'click', () => {
    muted = enabled
    toggle()
  })
  on(tour, 'click', () => {
    if (!enabled && !muted) toggle()
  })
  on(document, 'visibilitychange', sync)
  return () => {
    clearTimeout(suspendTimer)
    player?.stop()
    setEnabled(false)
    ctx?.close().catch(() => {})
  }
}

// Native disclosures remain available without JS. In the 3D tour, use a
// dialog so reading a long case study doesn't change the camera's scroll path.
function caseStudies(on) {
  if (!window.HTMLDialogElement?.prototype.showModal) return () => {}
  const dialog = document.createElement('dialog')
  dialog.className = 'entry-dialog'
  dialog.setAttribute('data-lenis-prevent', '')
  dialog.setAttribute('aria-labelledby', 'entry-heading')
  dialog.innerHTML = `<form method="dialog"><button aria-label="Close details" autofocus>×</button></form>
    <h2 id="entry-heading"></h2><p class="loc-meta"></p><p class="entry-summary"></p><div class="notes"></div>`
  document.body.append(dialog)
  const originals = new Map()
  for (const details of document.querySelectorAll('details[data-entry]')) {
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-haspopup','dialog')
    button.dataset.entry = details.dataset.entry
    button.innerHTML = details.querySelector('summary').innerHTML
    details.replaceWith(button)
    originals.set(button,details)
    on(button,'click',()=>{
      dialog.querySelector('h2').textContent=button.querySelector('.entry-name').textContent
      for (const cls of ['.loc-meta','.entry-summary']) {
        dialog.querySelector(cls).textContent=button.querySelector(cls).textContent
      }
      const notes=dialog.querySelector('.notes')
      notes.replaceChildren(details.querySelector('.entry-body').cloneNode(true))
      const repo=button.parentElement.querySelector('a')
      if(repo) notes.append(repo.cloneNode(true))
      dialog.showModal()
      dialog.scrollTop=0
    })
  }
  on(dialog,'click',event=>{
    if(event.target!==dialog)return
    const rect=dialog.getBoundingClientRect()
    if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom)dialog.close()
  })
  return ()=>{
    dialog.remove()
    for(const [button,details] of originals)button.replaceWith(details)
  }
}

export function controls() {
  const controller = new AbortController()
  const on = (target, type, listener) => target.addEventListener(type, listener, {signal: controller.signal})
  const restoreEntries = caseStudies(on)
  const menu = document.getElementById('menu')
  const nav = document.getElementById(menu.getAttribute('aria-controls')) || document.querySelector('header nav')
  const isOpen = () => menu.getAttribute('aria-expanded') === 'true'
  const toggleMenu = open => {
    document.body.classList.toggle('menu-open', open)
    menu.setAttribute('aria-expanded', String(open))
  }
  on(menu, 'click', event => {
    toggleMenu(!isOpen())
    if (isOpen() && event.detail === 0) nav?.querySelector('a')?.focus({preventScroll: true})
  })
  on(document, 'keydown', event => {
    if (event.key !== 'Escape' || !isOpen()) return
    toggleMenu(false)
    menu.focus({preventScroll: true})
  })
  on(document, 'click', event => {
    if (isOpen() && !menu.contains(event.target)) toggleMenu(false)
  })
  on(document, 'focusin', event => {
    if (isOpen() && !menu.contains(event.target) && !nav?.contains(event.target)) toggleMenu(false)
  })
  on(window, 'resize', () => { if (isOpen()) toggleMenu(false) })

  const disposeSound = soundControl(document.getElementById('sound'), on)
  const cursor = document.getElementById('cursor')
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  let magnet
  function release() {
    magnet?.style.removeProperty('translate')
    magnet = null
  }
  function hide() {
    release()
    cursor.classList.remove('is-visible', 'is-over')
  }
  on(fine, 'change', hide)
  on(window, 'blur', hide)
  on(document, 'pointerleave', hide)
  on(document, 'pointermove', event => {
    if (!fine.matches || event.pointerType === 'touch') return
    const {clientX: x, clientY: y, target} = event
    cursor.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`
    cursor.classList.add('is-visible')
    cursor.classList.toggle('is-over', !!target.closest('a,button,summary'))
    const next = target.closest('[data-magnetic]')
    if (next !== magnet) release()
    if (!next) return
    magnet = next
    const rect = next.getBoundingClientRect()
    const dx = (x - rect.left) / rect.width - .5
    const dy = (y - rect.top) / rect.height - .5
    next.style.translate = `${dx * 12}px ${dy * 10}px`
  })
  on(document, 'pointerout', e => {
    if (magnet && !magnet.contains(e.relatedTarget)) release()
  })

  const copy = document.querySelector('[data-copy]')
  const initialText = copy?.textContent
  let reset
  if (copy) on(copy, 'click', async () => {
    let result
    try {
      await navigator.clipboard.writeText(copy.dataset.copy)
      result = 'Copied'
    } catch {
      result = 'Select email manually'
    }
    if (controller.signal.aborted) return
    clearTimeout(reset)
    copy.textContent = result
    reset = setTimeout(() => { copy.textContent = initialText }, 2200)
  })

  return () => {
    controller.abort()
    restoreEntries()
    clearTimeout(reset)
    if (copy) copy.textContent = initialText
    toggleMenu(false)
    hide()
    disposeSound()
  }
}

