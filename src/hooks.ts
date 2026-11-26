import { useEffect, useState, type RefObject } from 'react'

export const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** True once the element has scrolled into view. Always true when motion is reduced. */
export function useInViewOnce(ref: RefObject<Element | null>, threshold = 0.15) {
  const [seen, setSeen] = useState(reduceMotion || typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    const el = ref.current
    if (seen || !el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, seen, threshold])
  return seen
}

/** Hero background: a slowly drifting contour map that bends toward the pointer. */
export function useContours(ref: RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const cv = ref.current
    const cx = cv?.getContext('2d')
    if (!cv || !cx) return
    const CELL = 16
    const t0 = Math.random() * 100
    let cw = 0, ch = 0, gx = 0, gy = 0
    let vals = new Float32Array(0)
    let px = 0.72, py = 0.4, tx = 0.72, ty = 0.4
    let visible = true, last = 0, raf = 0

    const size = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cw = r.width; ch = r.height
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr)
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gx = Math.ceil(cw / CELL) + 1; gy = Math.ceil(ch / CELL) + 1
      vals = new Float32Array(gx * gy)
    }
    const f = (x: number, y: number, t: number) => {
      const dx = x - cw * px, dy = y - ch * py
      return Math.sin(x * 0.0042 + t * 0.21) * Math.cos(y * 0.0051 - t * 0.17) +
        0.6 * Math.sin((x + y) * 0.0027 + t * 0.13) +
        0.45 * Math.cos(x * 0.0079 - y * 0.0033 + t * 0.09) +
        0.42 * Math.sin(Math.sqrt(dx * dx + dy * dy) * 0.011 - t * 0.3)
    }
    const frame = (now: number) => {
      const t = t0 + now / 1000
      px += (tx - px) * 0.04; py += (ty - py) * 0.04
      for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) vals[j * gx + i] = f(i * CELL, j * CELL, t)
      cx.clearRect(0, 0, cw, ch)
      cx.lineWidth = 1
      for (let k = 0; k < 13; k++) {
        const lv = -1.8 + k * 0.3
        cx.strokeStyle = k % 4 === 2 ? 'rgba(227,178,106,0.5)' : 'rgba(143,166,184,0.26)'
        cx.beginPath()
        for (let j = 0; j < gy - 1; j++) {
          for (let i = 0; i < gx - 1; i++) {
            const a = vals[j * gx + i], b = vals[j * gx + i + 1]
            const c = vals[(j + 1) * gx + i + 1], d = vals[(j + 1) * gx + i]
            const id = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (d > lv ? 1 : 0)
            if (id === 0 || id === 15) continue
            const x = i * CELL, y = j * CELL
            const T = [x + (CELL * (lv - a)) / (b - a), y], R = [x + CELL, y + (CELL * (lv - b)) / (c - b)]
            const B = [x + (CELL * (lv - d)) / (c - d), y + CELL], L = [x, y + (CELL * (lv - a)) / (d - a)]
            let seg: number[][]
            switch (id) {
              case 1: case 14: seg = [L, B]; break
              case 2: case 13: seg = [B, R]; break
              case 3: case 12: seg = [L, R]; break
              case 4: case 11: seg = [T, R]; break
              case 6: case 9: seg = [T, B]; break
              case 7: case 8: seg = [L, T]; break
              case 5: seg = [L, T, B, R]; break
              default: seg = [L, B, T, R]
            }
            cx.moveTo(seg[0][0], seg[0][1]); cx.lineTo(seg[1][0], seg[1][1])
            if (seg.length === 4) { cx.moveTo(seg[2][0], seg[2][1]); cx.lineTo(seg[3][0], seg[3][1]) }
          }
        }
        cx.stroke()
      }
    }
    const loop = (now: number) => {
      if (visible && now - last > 40) { last = now; frame(now) }
      raf = requestAnimationFrame(loop)
    }
    const onResize = () => { size(); frame(performance.now()) }
    const onMove = (ev: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      tx = (ev.clientX - r.left) / r.width; ty = (ev.clientY - r.top) / r.height
    }
    size(); frame(0)
    window.addEventListener('resize', onResize)
    let io: IntersectionObserver | undefined
    const host = cv.parentElement
    if (!reduceMotion) {
      host?.addEventListener('pointermove', onMove, { passive: true })
      io = new IntersectionObserver((es) => { visible = es[0].isIntersecting })
      io.observe(cv)
      raf = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(raf)
      io?.disconnect()
      window.removeEventListener('resize', onResize)
      host?.removeEventListener('pointermove', onMove)
    }
  }, [ref])
}
