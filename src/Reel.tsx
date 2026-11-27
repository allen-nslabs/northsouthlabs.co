import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { projects } from './data'
import { SHOTS } from './shots'
import { reduceMotion } from './hooks'
import { BorderBeam } from '@/components/ui/border-beam'

export const WIDE_QUERY = '(min-width: 1024px) and (min-height: 620px)'
/** Viewport heights of scrolling per project. */
const STEP = 0.6
const pad = (n: number) => String(n).padStart(2, '0')
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']

/**
 * Every project as a clip on a card. On a desktop the cards stand in a 3D row and scrolling walks
 * along it: the card in front plays, the rest wait as stills. Small screens and reduced motion get a plain column.
 */
export function Reel() {
  const root = useRef<HTMLElement>(null)
  const cards = useRef<(HTMLAnchorElement | null)[]>([])
  const curRef = useRef(0)
  const [cur, setCur] = useState(0)
  const [wide, setWide] = useState(false)
  const N = projects.length
  const flat = reduceMotion

  const goTo = (i: number) => {
    const el = root.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + clamp(i, 0, N - 1) * STEP * window.innerHeight, behavior: 'smooth' })
  }

  useEffect(() => {
    const el = root.current
    if (!el || flat) return
    const mq = window.matchMedia(WIDE_QUERY)
    const top = () => el.getBoundingClientRect().top + window.scrollY
    let queued = false
    const update = () => {
      queued = false
      setWide(mq.matches)
      if (!mq.matches) { for (const c of cards.current) if (c) c.style.cssText = ''; return }
      const pos = clamp((window.scrollY - top()) / (STEP * window.innerHeight), 0, N - 1)
      cards.current.forEach((c, i) => {
        if (!c) return
        const d = i - pos, a = Math.abs(d)
        const x = Math.sign(d) * (Math.min(a, 1) * 64 + Math.max(0, a - 1) * 34)
        c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}%,0,${(-Math.min(a, 3) * 300).toFixed(1)}px) rotateY(${(clamp(d, -1, 1) * -42).toFixed(2)}deg)`
        c.style.opacity = String(clamp(1 - (a - 1.7) / 1.1, 0, 1))
        c.style.zIndex = String(100 - Math.round(a * 10))
        c.style.pointerEvents = a > 2.6 ? 'none' : ''
        c.style.setProperty('--dim', (Math.min(a, 1) * 0.62).toFixed(3))
      })
      const i = Math.round(pos)
      if (i !== curRef.current) { curRef.current = i; setCur(i) }
    }
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
    const onKey = (ev: KeyboardEvent) => {
      if (!mq.matches || ev.metaKey || ev.ctrlKey || ev.altKey) return
      const y = window.scrollY - top()
      if (y < -40 || y > (N - 1) * STEP * window.innerHeight + 40) return
      if (ev.key === 'ArrowRight' && curRef.current < N - 1) { ev.preventDefault(); goTo(curRef.current + 1) }
      if (ev.key === 'ArrowLeft' && curRef.current > 0) { ev.preventDefault(); goTo(curRef.current - 1) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    mq.addEventListener('change', onScroll)
    document.addEventListener('keydown', onKey)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      mq.removeEventListener('change', onScroll)
      document.removeEventListener('keydown', onKey)
    }
    // goTo only reads refs and constants
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [N, flat])

  // Only what is on screen plays, and in the 3D row only the card in front.
  useEffect(() => {
    if (flat || typeof IntersectionObserver === 'undefined') return
    const vids = cards.current.map((c) => c?.querySelector('video') ?? null)
    const seen = new Set<number>()
    const sync = () => vids.forEach((v, i) => {
      if (!v) return
      if (seen.has(i) && (!wide || i === cur)) v.play().catch(() => {})
      else v.pause()
    })
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const i = vids.indexOf(e.target as HTMLVideoElement)
        if (e.isIntersecting) seen.add(i); else seen.delete(i)
      }
      sync()
    }, { threshold: 0.35 })
    for (const v of vids) if (v) io.observe(v)
    return () => io.disconnect()
  }, [cur, wide, flat])

  const p = projects[cur]
  return (
    <section className={`reel${flat ? ' flat' : ''}`} id="work" ref={root} style={{ '--n': N, '--step': STEP } as React.CSSProperties}>
      {projects.map((q, i) => <i key={q.id} className="reel-snap" style={{ top: `${i * STEP * 100}vh` }} />)}
      <div className="reel-pin">
        <div className="wrap reel-head">
          <p className="mono">Project demos</p>
          <h2>{COUNT[N] ?? N} projects, in motion.</h2>
        </div>
        <div className="reel-stage">
          {projects.map((q, i) => {
            const s = SHOTS[q.id]
            return (
              <a
                key={q.id}
                ref={(el) => { cards.current[i] = el }}
                href={`#${q.id}`}
                className={`reel-card${i === cur ? ' on' : ''}`}
                aria-label={`How we built ${q.name}`}
                onClick={(ev) => {
                  // A card off to the side comes to the front first. The front card opens its sheet.
                  if (wide && i !== cur) { ev.preventDefault(); ev.stopPropagation(); goTo(i) }
                }}
              >
                <span className={`reel-media${s?.bg ? ' fit' : ''}`} style={s?.bg ? { background: s.bg } : undefined}>
                  {!s ? <span className="reel-blank">{q.name}</span>
                    : flat ? <img src={s.poster} alt="" loading="lazy" />
                    : <video src={s.video} poster={s.poster} loop muted playsInline preload="none" />}
                  {wide && i === cur && <BorderBeam size={160} duration={9} colorFrom="#E3B26A" colorTo="#516A7D" />}
                </span>
                <span className="reel-inline">
                  <span className="mono">{pad(i + 1)} / {pad(N)} · {q.label}</span>
                  <span className="reel-name">{q.name}</span>
                  <span className="reel-desc">{q.blurb}</span>
                  <span className={`status ${q.indexStatusClass}`}>{q.indexStatus}</span>
                </span>
              </a>
            )
          })}
        </div>
        <div className="wrap reel-cap">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={p.id} className="reel-text" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22, ease: 'easeOut' }}>
              <span className="mono"><b>{pad(cur + 1)}</b> / {pad(N)} · {p.label}{SHOTS[p.id] ? ` · ${SHOTS[p.id].caption}` : ''}</span>
              <h3>{p.name}</h3>
              <p>{p.blurb}</p>
            </motion.div>
          </AnimatePresence>
          <div className="reel-side">
            <span className={`status ${p.indexStatusClass}`}>{p.indexStatus}</span>
            <a className="visit" href={`#${p.id}`}>How we built {p.name} <span aria-hidden="true">→</span></a>
            <span className="hud-nav">
              <button type="button" aria-label="Previous project" disabled={cur === 0} onClick={() => goTo(cur - 1)}>←</button>
              <button type="button" aria-label="Next project" disabled={cur === N - 1} onClick={() => goTo(cur + 1)}>→</button>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
