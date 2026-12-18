import { useEffect, useRef } from 'react'

/**
 * Decorative hero background: spectral light-trail rings strung along an axis
 * (red at a narrow tip, widening into a blue swirl), drawn with additive
 * blending so overlapping strands glow. Each ring is a 3D circle seen at an
 * angle, so it projects to an ellipse; turning the view angle over time makes
 * the whole shape rotate and breathe.
 *
 * Pauses when off-screen or in a hidden tab, and draws a single still frame
 * for people who prefer reduced motion.
 */

const RINGS = 46
const STRANDS = 3

interface Ring {
  u: number
  hue: number
  phase: number
  strandOffsets: number[]
}

function buildRings(): Ring[] {
  return Array.from({ length: RINGS }, (_, i) => {
    const u = i / (RINGS - 1)
    return {
      u,
      // Red (0) at the tip through yellow/green to blue (~225) at the swirl.
      hue: Math.pow(u, 1.35) * 225,
      phase: i * 0.37,
      strandOffsets: Array.from({ length: STRANDS }, (_, s) => (s - (STRANDS - 1) / 2) * 0.035),
    }
  })
}

/** Ring radius along the axis: a thin red tip that flares to its widest in
 * the blue, then curls back in at the end. */
function profile(u: number): number {
  const peak = 0.82
  if (u <= peak) return 0.06 + Math.pow(u / peak, 1.15) * 0.94
  const k = (u - peak) / (1 - peak)
  return 1 - k * k * 0.5
}

function draw(
  ctx: CanvasRenderingContext2D,
  rings: Ring[],
  width: number,
  height: number,
  t: number,
) {
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, width, height)
  ctx.globalCompositeOperation = 'lighter'

  const portrait = height > width
  const radius = portrait ? width * 0.42 : Math.min(height * 0.34, width * 0.22)
  const cx = width / 2
  const cy = height / 2

  // View angle: 0 is side-on (rings collapse to lines), π/2 is down the axis.
  // Mostly side-on, swinging slowly so the rings open and close.
  const view = 0.55 + Math.sin(t * 0.18) * 0.2
  const sinV = Math.sin(view)
  const cosV = Math.cos(view)
  const tilt = Math.sin(t * 0.11) * 0.08 - 0.04

  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(tilt)

  // Lay the axis edge to edge: the red tip sits just inside the left edge and
  // the wide blue end runs off the right, so neither side leaves a gap. The
  // length still breathes a little with the view angle for depth.
  const startX = -cx + width * 0.04
  const length = (width - width * 0.04) * (0.88 + 0.12 * cosV)
  const axisX = (u: number) => startX + u * length
  for (const ring of rings) {
    const breathe = 1 + Math.sin(t * 0.9 - ring.u * 7 + ring.phase) * 0.05
    const r = profile(ring.u) * radius * breathe
    const x = axisX(ring.u)
    const twist = Math.sin(t * 0.45 + ring.u * 5) * 0.22 * ring.u
    const lightness = 58 - ring.u * 3

    for (const offset of ring.strandOffsets) {
      const rr = r * (1 + offset)
      const rx = Math.max(1, Math.abs(rr * sinV))
      // Wide soft pass for glow, then a thin bright filament on top.
      ctx.lineWidth = 6
      ctx.strokeStyle = `hsla(${ring.hue}, 100%, ${lightness}%, 0.05)`
      ctx.beginPath()
      ctx.ellipse(x, 0, rx, rr, twist, 0, Math.PI * 2)
      ctx.stroke()

      ctx.lineWidth = 1
      ctx.strokeStyle = `hsla(${ring.hue}, 100%, ${lightness + 10}%, 0.32)`
      ctx.beginPath()
      ctx.ellipse(x, 0, rx, rr, twist, 0, Math.PI * 2)
      ctx.stroke()
    }
  }

  // Glowing red tip where the rings begin.
  const tipX = axisX(0)
  const glow = ctx.createRadialGradient(tipX, 0, 0, tipX, 0, 14)
  glow.addColorStop(0, 'rgba(255, 120, 100, 0.95)')
  glow.addColorStop(1, 'rgba(255, 40, 40, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(tipX, 0, 14, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

export function HeroVortex() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const rings = buildRings()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    const start = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const paint = (now: number) => draw(ctx, rings, width, height, (now - start) / 1000)

    const loop = (now: number) => {
      paint(now)
      frame = requestAnimationFrame(loop)
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      frame = 0
      if (reduceMotion.matches) {
        // A fixed moment that shows the shape at a flattering angle.
        draw(ctx, rings, width, height, 4)
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(loop)
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reduceMotion.matches || !frame) paint(performance.now())
      sync()
    })
    resizeObserver.observe(canvas)

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    intersection.observe(canvas)

    document.addEventListener('visibilitychange', sync)
    reduceMotion.addEventListener('change', sync)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduceMotion.removeEventListener('change', sync)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-vortex" aria-hidden="true" />
}
