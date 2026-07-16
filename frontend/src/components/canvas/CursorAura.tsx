import { useEffect, useRef } from 'react'

/**
 * CursorAura — ML/AI themed custom cursor with:
 *  • glowing dot that follows cursor exactly
 *  • lagging ring (gives "magnetic" feel)
 *  • data-pulse trail particles
 *  • ripple burst on click (neural activation)
 *  • hover detection for interactive elements
 */
export default function CursorAura() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const pos     = useRef({ x: -200, y: -200 })
  const ring    = useRef({ x: -200, y: -200 })
  const rafRef  = useRef<number>(0)
  const trailTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ringEl = ringRef.current
    if (!dot || !ringEl) return

    // ── Mouse tracking ───────────────────────────────────────
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }

      // Spawn trail particle every 40ms (throttled via interval instead)
      spawnTrail(e.clientX, e.clientY)

      // Hover detection
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const isHovered = el?.closest(
        'a, button, [role="button"], input, textarea, select, label, .glass-hover, [tabindex="0"]'
      )
      if (isHovered) {
        ringEl.classList.add('hovered')
      } else {
        ringEl.classList.remove('hovered')
      }
    }

    // ── Click ripple ─────────────────────────────────────────
    const onClick = (e: MouseEvent) => {
      // Primary ripple — cyan
      createRipple(e.clientX, e.clientY, 80, 'rgba(0,212,255,0.35)')
      // Secondary ripple — violet (slightly delayed)
      setTimeout(() => createRipple(e.clientX, e.clientY, 54, 'rgba(139,92,246,0.25)'), 80)
    }

    // ── Trail particle ───────────────────────────────────────
    let lastTrail = 0
    function spawnTrail(x: number, y: number) {
      const now = Date.now()
      if (now - lastTrail < 38) return
      lastTrail = now

      const particle = document.createElement('div')
      particle.className = 'cursor-trail'
      particle.style.left = x + 'px'
      particle.style.top  = y + 'px'
      // Random hue shift between cyan and violet
      const colors = ['#00d4ff', '#22d3ee', '#a78bfa', '#8b5cf6']
      const col = colors[Math.floor(Math.random() * colors.length)]
      particle.style.background = col
      particle.style.boxShadow  = `0 0 6px ${col}`
      const size = (Math.random() * 4 + 3).toFixed(1)
      particle.style.width  = size + 'px'
      particle.style.height = size + 'px'
      document.body.appendChild(particle)
      setTimeout(() => particle.remove(), 560)
    }

    // ── Ripple burst ─────────────────────────────────────────
    function createRipple(x: number, y: number, size: number, color: string) {
      const r = document.createElement('div')
      r.className = 'ripple-burst'
      r.style.left   = x + 'px'
      r.style.top    = y + 'px'
      r.style.width  = size + 'px'
      r.style.height = size + 'px'
      r.style.border = `2px solid ${color}`
      document.body.appendChild(r)
      setTimeout(() => r.remove(), 560)
    }

    // ── Animation loop — ring lags behind dot ─────────────────
    function animate() {
      const d = dot
      const r = ringEl
      if (d && r) {
        // Dot: instant
        d.style.left = pos.current.x + 'px'
        d.style.top  = pos.current.y + 'px'

        // Ring: smooth lag
        ring.current.x += (pos.current.x - ring.current.x) * 0.12
        ring.current.y += (pos.current.y - ring.current.y) * 0.12
        r.style.left = ring.current.x + 'px'
        r.style.top  = ring.current.y + 'px'
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('click', onClick)
      if (trailTimer.current) clearInterval(trailTimer.current)
    }
  }, [])

  return (
    <>
      <div id="cursor-dot"  ref={dotRef}  aria-hidden="true" />
      <div id="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  )
}
