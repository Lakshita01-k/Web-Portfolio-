import { useEffect, useRef, useCallback } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  pulsePhase: number
  layer: number  // 0=input 1=hidden 2=output
}

interface DataPulse {
  fromIdx: number
  toIdx: number
  progress: number
  speed: number
  alpha: number
}

const NODE_COUNT        = 90
const MAX_DIST          = 160
const MOUSE_ATTRACT_DIST = 180
const MOUSE_ATTRACT_STR  = 0.28
const DRIFT_SPEED       = 0.22
const MAX_PULSES        = 32

function makeNodes(w: number, h: number): Node[] {
  return Array.from({ length: NODE_COUNT }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * DRIFT_SPEED,
    vy: (Math.random() - 0.5) * DRIFT_SPEED,
    radius: Math.random() * 2.4 + 1.2,
    pulsePhase: Math.random() * Math.PI * 2,
    layer: i % 3,
  }))
}

interface Props { isDark: boolean }

export default function NeuralCanvas({ isDark }: Props) {
  const canvasRef    = useRef<HTMLCanvasElement>(null)
  const nodesRef     = useRef<Node[]>([])
  const pulsesRef    = useRef<DataPulse[]>([])
  const mouseRef     = useRef({ x: -9999, y: -9999 })
  const rafRef       = useRef<number>(0)
  const timeRef      = useRef<number>(0)
  const lastPulseRef = useRef<number>(0)

  const onMouseMove  = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY }
  }, [])
  const onMouseLeave = useCallback(() => {
    mouseRef.current = { x: -9999, y: -9999 }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      if (nodesRef.current.length === 0)
        nodesRef.current = makeNodes(canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    // ── Color palette ─────────────────────────────────────────
    const CYAN   = isDark ? '0,212,255'   : '0,100,180'
    const PURPLE = isDark ? '139,92,246'  : '100,40,200'
    const AMBER  = isDark ? '251,191,36'  : '220,120,20'
    const edgeMaxAlpha  = isDark ? 0.22 : 0.14
    const nodeBaseAlpha = isDark ? 0.90 : 0.65

    function spawnPulse(nodes: Node[]) {
      if (pulsesRef.current.length >= MAX_PULSES) return
      const i = Math.floor(Math.random() * nodes.length)
      const a = nodes[i]
      let bestJ = -1, bestD = Infinity
      for (let j = 0; j < nodes.length; j++) {
        if (j === i) continue
        const d = Math.hypot(a.x - nodes[j].x, a.y - nodes[j].y)
        if (d < MAX_DIST && d < bestD) { bestD = d; bestJ = j }
      }
      if (bestJ === -1) return
      pulsesRef.current.push({
        fromIdx: i, toIdx: bestJ,
        progress: 0,
        speed: Math.random() * 0.009 + 0.005,
        alpha: Math.random() * 0.6 + 0.4,
      })
    }

    function draw(ts: number) {
      if (!canvas || !ctx) return
      const dt = Math.min(ts - timeRef.current, 32)
      timeRef.current = ts

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const mouse = mouseRef.current
      const nodes = nodesRef.current
      const w = canvas.width, h = canvas.height
      const t = ts * 0.001

      // Spawn pulses
      if (ts - lastPulseRef.current > 280) {
        spawnPulse(nodes); lastPulseRef.current = ts
      }

      // ── Mouse proximity zone glow ───────────────────────────
      if (mouse.x > 0 && mouse.x < w) {
        const zoneGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, MOUSE_ATTRACT_DIST)
        zoneGrad.addColorStop(0,   isDark ? 'rgba(0,212,255,0.045)' : 'rgba(0,100,180,0.04)')
        zoneGrad.addColorStop(0.5, isDark ? 'rgba(139,92,246,0.02)' : 'rgba(100,40,200,0.015)')
        zoneGrad.addColorStop(1,   'rgba(0,0,0,0)')
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, MOUSE_ATTRACT_DIST, 0, Math.PI * 2)
        ctx.fillStyle = zoneGrad
        ctx.fill()
      }

      // ── Update nodes — attracted toward cursor ──────────────
      for (const n of nodes) {
        const dx = mouse.x - n.x
        const dy = mouse.y - n.y
        const dist = Math.hypot(dx, dy)

        if (dist < MOUSE_ATTRACT_DIST && dist > 0) {
          // Attract gently
          const f = ((MOUSE_ATTRACT_DIST - dist) / MOUSE_ATTRACT_DIST) * MOUSE_ATTRACT_STR
          n.vx += (dx / dist) * f
          n.vy += (dy / dist) * f
        }

        // Dampen
        n.vx *= 0.975; n.vy *= 0.975
        const spd = Math.hypot(n.vx, n.vy)
        if (spd > DRIFT_SPEED * 5) {
          n.vx = (n.vx / spd) * DRIFT_SPEED * 5
          n.vy = (n.vy / spd) * DRIFT_SPEED * 5
        }
        n.x += n.vx * (dt * 0.06)
        n.y += n.vy * (dt * 0.06)

        // Wrap around edges
        if (n.x < -60) n.x = w + 60; if (n.x > w + 60) n.x = -60
        if (n.y < -60) n.y = h + 60; if (n.y > h + 60) n.y = -60
      }

      // ── Draw edges ──────────────────────────────────────────
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist >= MAX_DIST) continue

          const alpha = edgeMaxAlpha * (1 - dist / MAX_DIST)
          const midX = (a.x + b.x) / 2, midY = (a.y + b.y) / 2
          const mDist = Math.hypot(midX - mouse.x, midY - mouse.y)
          const boost = mDist < 210 ? (1 - mDist / 210) * 0.6 : 0

          let col = CYAN
          if (boost > 0.25) col = AMBER
          else if (boost > 0.08) col = PURPLE

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(${col},${Math.min(alpha + boost * 0.4, 0.7)})`
          ctx.lineWidth = boost > 0.2 ? 1.6 : boost > 0.08 ? 1.1 : 0.6
          ctx.stroke()
        }
      }

      // ── Draw data pulses (glowing dots on edges) ────────────
      const live: DataPulse[] = []
      for (const p of pulsesRef.current) {
        p.progress += p.speed * (dt * 0.06)
        if (p.progress >= 1) continue
        const a = nodes[p.fromIdx], b = nodes[p.toIdx]
        const px = a.x + (b.x - a.x) * p.progress
        const py = a.y + (b.y - a.y) * p.progress

        // Close to mouse = glow brighter
        const mDist = Math.hypot(px - mouse.x, py - mouse.y)
        const brightBoost = mDist < 120 ? (1 - mDist / 120) * 0.5 : 0
        const effectiveAlpha = Math.min(p.alpha + brightBoost, 1)

        const g = ctx.createRadialGradient(px, py, 0, px, py, 10)
        g.addColorStop(0,   `rgba(${CYAN},${effectiveAlpha})`)
        g.addColorStop(0.4, `rgba(${CYAN},${effectiveAlpha * 0.35})`)
        g.addColorStop(1,   `rgba(${CYAN},0)`)
        ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2)
        ctx.fillStyle = g; ctx.fill()
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${effectiveAlpha * 0.9})`; ctx.fill()
        live.push(p)
      }
      pulsesRef.current = live

      // ── Draw nodes ──────────────────────────────────────────
      for (const n of nodes) {
        const pulse = Math.sin(t * 1.4 + n.pulsePhase) * 0.25 + 0.75
        const r     = n.radius * pulse
        const mDist = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        const nearby = mDist < MOUSE_ATTRACT_DIST

        let col: string
        if (nearby && mDist < 60) col = AMBER
        else if (n.layer === 2) col = PURPLE
        else col = CYAN

        const glowR = nearby ? r * 9 : r * 6
        const glowAlpha = nearby
          ? nodeBaseAlpha * pulse * (0.7 + (1 - mDist / MOUSE_ATTRACT_DIST) * 0.3)
          : nodeBaseAlpha * pulse * 0.55

        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR)
        g.addColorStop(0,   `rgba(${col},${glowAlpha})`)
        g.addColorStop(0.5, `rgba(${col},${glowAlpha * 0.2})`)
        g.addColorStop(1,   `rgba(${col},0)`)
        ctx.beginPath(); ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2)
        ctx.fillStyle = g; ctx.fill()

        // Core dot
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${col},${nodeBaseAlpha})`; ctx.fill()

        // Extra ring for nearby nodes
        if (nearby && mDist < 100) {
          const ringAlpha = (1 - mDist / 100) * 0.45
          ctx.beginPath(); ctx.arc(n.x, n.y, r * 3.5, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(${col},${ringAlpha})`
          ctx.lineWidth = 0.8
          ctx.stroke()
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [isDark, onMouseMove, onMouseLeave])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: isDark ? 0.70 : 0.45 }}
      aria-hidden="true"
    />
  )
}
