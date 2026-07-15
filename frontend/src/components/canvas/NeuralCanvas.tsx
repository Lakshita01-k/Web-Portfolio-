import { useEffect, useRef, useCallback } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  pulsePhase: number
  layer: number         // 0=input 1=hidden 2=output
}

interface DataPulse {
  fromIdx: number
  toIdx: number
  progress: number      // 0 → 1
  speed: number
  alpha: number
}

const NODE_COUNT       = 80
const MAX_DIST         = 155
const MOUSE_REPEL_DIST = 130
const MOUSE_REPEL_STR  = 0.4
const DRIFT_SPEED      = 0.25
const MAX_PULSES       = 28

function makeNodes(w: number, h: number): Node[] {
  return Array.from({ length: NODE_COUNT }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * DRIFT_SPEED,
    vy: (Math.random() - 0.5) * DRIFT_SPEED,
    radius: Math.random() * 2.2 + 1.2,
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

  const onMouseMove  = useCallback((e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY } }, [])
  const onMouseLeave = useCallback(() => { mouseRef.current = { x: -9999, y: -9999 } }, [])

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

    // Colors
    const CYAN   = isDark ? '0,212,255'   : '0,120,180'
    const PURPLE = isDark ? '139,92,246'  : '109,40,217'
    const edgeMaxAlpha  = isDark ? 0.20 : 0.13
    const nodeBaseAlpha = isDark ? 0.88 : 0.70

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
      pulsesRef.current.push({ fromIdx: i, toIdx: bestJ, progress: 0,
        speed: Math.random() * 0.009 + 0.005, alpha: Math.random() * 0.55 + 0.45 })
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

      // Spawn data pulses
      if (ts - lastPulseRef.current > 300) {
        spawnPulse(nodes); lastPulseRef.current = ts
      }

      // Update nodes
      for (const n of nodes) {
        const dx = n.x - mouse.x, dy = n.y - mouse.y
        const dist = Math.hypot(dx, dy)
        if (dist < MOUSE_REPEL_DIST && dist > 0) {
          const f = ((MOUSE_REPEL_DIST - dist) / MOUSE_REPEL_DIST) * MOUSE_REPEL_STR
          n.vx += (dx / dist) * f; n.vy += (dy / dist) * f
        }
        n.vx *= 0.98; n.vy *= 0.98
        const spd = Math.hypot(n.vx, n.vy)
        if (spd > DRIFT_SPEED * 4) { n.vx = (n.vx/spd)*DRIFT_SPEED*4; n.vy = (n.vy/spd)*DRIFT_SPEED*4 }
        n.x += n.vx * (dt * 0.06); n.y += n.vy * (dt * 0.06)
        if (n.x < -60) n.x = w+60; if (n.x > w+60) n.x = -60
        if (n.y < -60) n.y = h+60; if (n.y > h+60) n.y = -60
      }

      // Draw edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i+1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dist = Math.hypot(a.x-b.x, a.y-b.y)
          if (dist >= MAX_DIST) continue
          const alpha = edgeMaxAlpha * (1 - dist / MAX_DIST)
          const midX = (a.x+b.x)/2, midY = (a.y+b.y)/2
          const mDist = Math.hypot(midX-mouse.x, midY-mouse.y)
          const boost = mDist < 190 ? (1 - mDist/190) * 0.5 : 0
          const col = boost > 0.06 ? PURPLE : CYAN
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y)
          ctx.strokeStyle = `rgba(${col},${Math.min(alpha+boost,0.65)})`
          ctx.lineWidth = boost > 0.1 ? 1.3 : 0.65
          ctx.stroke()
        }
      }

      // Draw data pulses (glowing dots traveling along edges)
      const live: DataPulse[] = []
      for (const p of pulsesRef.current) {
        p.progress += p.speed * (dt * 0.06)
        if (p.progress >= 1) continue
        const a = nodes[p.fromIdx], b = nodes[p.toIdx]
        const px = a.x + (b.x-a.x)*p.progress
        const py = a.y + (b.y-a.y)*p.progress
        const g = ctx.createRadialGradient(px,py,0,px,py,9)
        g.addColorStop(0,   `rgba(${CYAN},${p.alpha})`)
        g.addColorStop(0.4, `rgba(${CYAN},${p.alpha*0.35})`)
        g.addColorStop(1,   `rgba(${CYAN},0)`)
        ctx.beginPath(); ctx.arc(px,py,9,0,Math.PI*2)
        ctx.fillStyle = g; ctx.fill()
        ctx.beginPath(); ctx.arc(px,py,2.5,0,Math.PI*2)
        ctx.fillStyle = `rgba(255,255,255,${p.alpha*0.9})`; ctx.fill()
        live.push(p)
      }
      pulsesRef.current = live

      // Draw nodes
      for (const n of nodes) {
        const pulse = Math.sin(t*1.4 + n.pulsePhase) * 0.25 + 0.75
        const r     = n.radius * pulse
        const col   = n.layer === 2 ? PURPLE : CYAN
        const glowR = r * 6
        const g = ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,glowR)
        g.addColorStop(0,   `rgba(${col},${nodeBaseAlpha*pulse*0.55})`)
        g.addColorStop(0.5, `rgba(${col},${nodeBaseAlpha*pulse*0.12})`)
        g.addColorStop(1,   `rgba(${col},0)`)
        ctx.beginPath(); ctx.arc(n.x,n.y,glowR,0,Math.PI*2)
        ctx.fillStyle = g; ctx.fill()
        ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2)
        ctx.fillStyle = `rgba(${col},${nodeBaseAlpha})`; ctx.fill()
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
      style={{ opacity: isDark ? 0.65 : 0.4 }}
      aria-hidden="true"
    />
  )
}
