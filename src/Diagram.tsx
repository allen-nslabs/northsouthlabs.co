import { useMemo, useRef, useState, useEffect } from 'react'
import { D } from './data'
import { reduceMotion, useInViewOnce } from './hooks'

const W = 164, H = 54, GX = 224, GY = 110, P = 14

/** Architecture schematic drawn from the grid data in data.ts. Hovering a node lights up what it talks to. */
function Diagram({ k }: { k: string }) {
  const d = D[k]
  const [focus, setFocus] = useState<string | null>(null)

  const g = useMemo(() => {
    let cols = 0, rows = 0
    const at: Record<string, { x: number; y: number; m: boolean }> = {}
    for (const n of d.n) {
      const c = n[3] as number, r = n[4] as number
      cols = Math.max(cols, c + 1); rows = Math.max(rows, r + 1)
      at[n[0] as string] = { x: P + c * GX + W / 2, y: P + r * GY + H / 2, m: !!n[5] }
    }
    const edges = d.e.map(([from, to, label]) => {
      const a = at[from], b = at[to], dx = b.x - a.x, dy = b.y - a.y
      const t = Math.min(dx ? W / 2 / Math.abs(dx) : 9, dy ? H / 2 / Math.abs(dy) : 9)
      const len = Math.sqrt(dx * dx + dy * dy), gap = 5 / len
      const x1 = a.x + dx * (t + gap), y1 = a.y + dy * (t + gap)
      const x2 = b.x - dx * (t + gap), y2 = b.y - dy * (t + gap)
      return {
        from, to, label, m: a.m || b.m, len,
        path: `M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`,
        lx: (x1 + x2) / 2, ly: (y1 + y2) / 2 + (Math.abs(dy) < 1 ? -6 : 3),
      }
    })
    return { at, edges, vw: P * 2 + (cols - 1) * GX + W, vh: P * 2 + (rows - 1) * GY + H }
  }, [d])

  const lit = useMemo(() => {
    if (!focus) return null
    const on = new Set([focus])
    for (const e of g.edges) if (e.from === focus || e.to === focus) { on.add(e.from); on.add(e.to) }
    return on
  }, [focus, g])
  const edgeOn = (e: { from: string; to: string }) => (focus && (e.from === focus || e.to === focus) ? ' on' : '')

  return (
    <svg
      viewBox={`0 0 ${g.vw} ${g.vh}`}
      className={focus ? 'focus' : undefined}
      style={{ maxWidth: Math.round(g.vw * 1.12), minWidth: Math.round(g.vw * 0.74) }}
      role="img"
      aria-label={d.alt}
      onPointerLeave={() => setFocus(null)}
    >
      <defs>
        <marker id={`a-${k}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.8 L7 4 L0 7.2" fill="none" stroke="rgba(243,241,234,0.55)" strokeWidth="1" />
        </marker>
        <marker id={`am-${k}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.8 L7 4 L0 7.2" fill="none" stroke="#E3B26A" strokeWidth="1" />
        </marker>
      </defs>
      {g.edges.map((e, i) => (
        <g key={i}>
          <path
            className={`edge${e.m ? ' m' : ''}${edgeOn(e)}`}
            style={{ '--i': i } as React.CSSProperties}
            pathLength={1}
            d={e.path}
            markerEnd={`url(#a${e.m ? 'm' : ''}-${k})`}
          />
          {!reduceMotion && (
            <circle className={`dot${e.m ? ' m' : ''}${edgeOn(e)}`} r="2.1">
              <animateMotion dur={`${(1.6 + e.len / 90).toFixed(2)}s`} begin={`-${(i * 0.37).toFixed(2)}s`} repeatCount="indefinite" path={e.path} />
            </circle>
          )}
          {e.label && (
            <text className={`el${edgeOn(e)}`} textAnchor="middle" x={e.lx.toFixed(1)} y={e.ly.toFixed(1)}>{e.label}</text>
          )}
        </g>
      ))}
      {d.n.map((n, i) => {
        const id = n[0] as string, c = g.at[id], x = c.x - W / 2, y = c.y - H / 2, m = n[5] ? ' m' : ''
        return (
          <g
            key={id}
            className={`node${lit?.has(id) ? ' on' : ''}`}
            style={{ '--i': i } as React.CSSProperties}
            onPointerEnter={() => setFocus(id)}
          >
            <rect className={`box${m}`} x={x} y={y} width={W} height={H} rx="2" />
            <text className={`lbl${m}`} x={x + 12} y={y + 23}>{n[1]}</text>
            <text className="sub" x={x + 12} y={y + 40}>{n[2]}</text>
          </g>
        )
      })}
    </svg>
  )
}

/** The framed plate around a diagram. It draws itself in the first time it is seen. */
export function Plate({ k }: { k: string }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInViewOnce(ref)
  const [done, setDone] = useState(reduceMotion)
  useEffect(() => {
    if (!seen || done) return
    const t = setTimeout(() => setDone(true), 1900)
    return () => clearTimeout(t)
  }, [seen, done])
  return (
    <figure ref={ref} className={`plate reveal${seen ? ' in' : ''}${done ? ' done' : ''}`}>
      <div className="glow" />
      <div className="plate-scroll"><Diagram k={k} /></div>
      <figcaption>
        <span className="mono key">Model in the loop</span>
        <span className="mono">Architecture, simplified</span>
      </figcaption>
    </figure>
  )
}
