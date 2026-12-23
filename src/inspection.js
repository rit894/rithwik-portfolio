// Local rotations are independent of each instrument's own moving parts.
export function inspection(signal) {
  const target = document.querySelector('#inspect')
  const hint = target.querySelector('span')
  const pose = { yaw: 0, pitch: 0, open: 0 }
  let yaw = 0, pitch = 0, spin = 0, open = false
  let drag, moved = false, previous = -1
  const on = (name, fn) => target.addEventListener(name, fn, { signal })
  function setOpen(value) {
    open = value
    target.setAttribute('aria-pressed', String(open))
    hint.textContent = open ? 'Drag to rotate · Tap to reset' : previous===0 ? 'Drag to rotate · Tap to wave' : 'Drag to rotate · Tap to open'
  }
  function reset() {
    if (drag) target.releasePointerCapture(drag.id)
    drag = null
    yaw = pitch = spin = 0
    setOpen(false)
  }
  on('pointerdown', e => {
    if (e.button !== 0 || !e.isPrimary) return
    target.setPointerCapture(e.pointerId)
    drag = { id:e.pointerId, x:e.clientX, y:e.clientY, time:e.timeStamp }
    spin = 0
    moved = false
  })
  on('pointermove', e => {
    if (drag?.id !== e.pointerId) return
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y
    if (!moved && Math.hypot(dx, dy) < 5) return
    moved = true
    const radians = 4 / target.clientWidth
    yaw += dx * radians
    pitch = Math.max(-1.35, Math.min(1.35, pitch + dy * radians))
    spin = Math.max(-6, Math.min(6, dx * radians * 1000 / Math.max(12,e.timeStamp - drag.time)))
    drag.x = e.clientX
    drag.y = e.clientY
    drag.time = e.timeStamp
  })
  on('lostpointercapture', e => {
    if (drag?.id !== e.pointerId) return
    if (e.timeStamp - drag.time > 90) spin = 0
    drag = null
  })
  on('click', e => {
    if (moved && e.detail) return
    if (open) reset()
    else setOpen(true)
  })
  on('keydown', e => {
    if (e.key === 'Escape') return reset()
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return
    e.preventDefault()
    spin = 0
    yaw += e.key === 'ArrowRight' ? .35 : e.key === 'ArrowLeft' ? -.35 : 0
    pitch = Math.max(-1.35, Math.min(1.35, pitch + (e.key === 'ArrowDown' ? .28 : e.key === 'ArrowUp' ? -.28 : 0)))
  })
  signal.addEventListener('abort', () => { target.hidden = true; reset() })
  return { update(dt, index, fraction, scroll) {
    const hidden = index === 7 || fraction > .035 || (innerWidth <= 760 && scroll > 22)
    if (index !== previous || target.hidden !== hidden) {
      if (index !== previous) pose.yaw = pose.pitch = pose.open = 0
      previous = index
      reset()
      target.hidden = hidden
    }
    if (!drag) {
      yaw += spin * dt
      spin *= Math.exp(-4 * dt)
    }
    const follow = 1 - Math.exp(-dt * (drag ? 28 : 9))
    pose.yaw += Math.atan2(Math.sin(yaw-pose.yaw), Math.cos(yaw-pose.yaw)) * follow
    pose.pitch += (pitch - pose.pitch) * follow
    pose.open += (Number(open) - pose.open) * (1 - Math.exp(-dt * 4))
    return pose
  }}
}
