import { useRef, useEffect } from 'react'

interface Point {
  x: number
  y: number
  active: boolean
  targetX: number
}

const initialPoints: Point[] = [
  { x: 0, y: 30, active: true, targetX: 10 },
  { x: 0, y: 55, active: true, targetX: 10 },
  { x: 0, y: 70, active: true, targetX: 10 },
  { x: 0, y: 85, active: true, targetX: 10 },
  { x: 0, y: 50, active: true, targetX: 10 },
  { x: 0, y: 15, active: true, targetX: 10 },
  { x: 0, y: 5, active: true, targetX: 10 },
  { x: 0, y: 45, active: true, targetX: 10 },
  { x: 0, y: 75, active: true, targetX: 10 },
  { x: 0, y: 60, active: true, targetX: 10 },
]

const drawOrder = [0, 8, 2, 5, 9, 3, 6, 1, 7, 4]

export default function FluidTraceGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')!
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const points = initialPoints.map((p) => ({ ...p, targetX: 10 }))
    let offset = 0
    let step = 0
    let iterations = 0
    const maxIterations = 40
    let animId: number

    function animate() {
      const w = rect.width
      const h = rect.height

      if (step === 0) {
        for (const p of points) {
          const dx = p.targetX - p.x
          p.x += dx * 0.1
        }
        offset++
      }

      if (offset >= 60) {
        offset = 0
        step++
        points.forEach((p, i) => {
          p.targetX = iterations * 20 + i * 15
        })
      }

      if (step > 0 && step < points.length) {
        for (let i = step; i < points.length; i++) {
          points[i].targetX = 10
          points[i].x = 10
        }
      }

      if (step >= points.length) {
        step = 0
        iterations++
        for (const p of points) {
          p.targetX = 10
        }
      }

      if (iterations > maxIterations) {
        iterations = 0
      }

      ctx.fillStyle = '#050506'
      ctx.fillRect(0, 0, w, h)

      const mapX = (x: number) => (x / 200) * w
      const mapY = (y: number) => (y / 100) * h

      ctx.beginPath()
      ctx.strokeStyle = '#1A1A1E'
      ctx.lineWidth = 2
      const ordered = drawOrder.map((i) => points[i])
      ctx.moveTo(mapX(ordered[0].x), mapY(ordered[0].y))
      for (let i = 1; i < ordered.length; i++) {
        ctx.lineTo(mapX(ordered[i].x), mapY(ordered[i].y))
      }
      ctx.stroke()

      ctx.beginPath()
      ctx.strokeStyle = '#C7FC77'
      ctx.lineWidth = 2
      ctx.moveTo(mapX(points[0].x), mapY(points[0].y))
      for (let i = 1; i <= step && i < points.length; i++) {
        ctx.lineTo(mapX(points[i].x), mapY(points[i].y))
      }
      ctx.stroke()

      animId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      style={{ display: 'block' }}
    />
  )
}
