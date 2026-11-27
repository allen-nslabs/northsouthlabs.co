import { createElement, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { projects, rules, small, type Project, about } from './data'
import { Plate } from './Diagram'
import { reduceMotion, useContours, useInViewOnce } from './hooks'
import { Safari } from '@/components/ui/safari'
import { NumberTicker } from '@/components/ui/number-ticker'
import { SHOTS } from './shots'
import { Reel, WIDE_QUERY } from './Reel'

const byId = Object.fromEntries(projects.map((p) => [p.id, p]))
const pad = (n: number) => String(n).padStart(2, '0')
const DECK_QUERY = WIDE_QUERY

function Reveal({ as = 'div', className = '', children }: { as?: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInViewOnce(ref)
  return createElement(as, { ref, className: `${className} reveal${seen ? ' in' : ''}` }, children)
}

/** A mono label that scrambles into place the first time it is seen. */
function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInViewOnce(ref, 0)
  const [shown, setShown] = useState(text)
  useEffect(() => {
    if (!seen || reduceMotion) return
    const pool = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/'
    const start = performance.now(), dur = 650
    let raf = 0
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur), cut = Math.floor(k * text.length)
      let out = text.slice(0, cut)
      for (let i = cut; i < text.length; i++) out += /[\s·]/.test(text[i]) ? text[i] : pool[(Math.random() * pool.length) | 0]
      setShown(out)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const settle = setTimeout(() => setShown(text), dur + 400)
    return () => { cancelAnimationFrame(raf); clearTimeout(settle); setShown(text) }
  }, [seen, text])
  return <span ref={ref} className="mono" aria-label={text}>{shown}</span>
}

const NAV = [['work', 'Projects'], ['deck', 'Details'], ['method', 'Method'], ['contact', 'Contact']]

function Nav() {
  const bar = useRef<HTMLElement>(null)
  const [active, setActive] = useState('')
  useEffect(() => {
    let queued = false
    const update = () => {
      queued = false
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
      let now = ''
      for (const [id] of NAV) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) now = id
      }
      setActive(now)
    }
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="North South Labs, top of page">
          <span className="mark" aria-hidden="true"><span>N</span><i /><span>S</span></span>
          <b>NORTH SOUTH LABS</b>
        </a>
        <nav className="pill" aria-label="Sections">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined} aria-current={active === id ? 'true' : undefined}>
              {active === id && (
                <motion.span layoutId="lamp" className="lamp" transition={{ type: 'spring', stiffness: 340, damping: 32 }} />
              )}
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>
      <i ref={bar} className="progress" aria-hidden="true" />
    </header>
  )
}

function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useContours(canvas)
  const title = 'We turn ideas into working software, with AI.'
  const words = title.split(' ')
  const tick = 'text-inherit dark:text-inherit tracking-[inherit]'
  return (
    <section className="hero">
      <canvas ref={canvas} id="field" aria-hidden="true" />
      <div className="wrap">
        <p className="mono">Independent product studio &middot; Fort Lauderdale, FL</p>
        <h1 aria-label={title}>
          {words.map((w, i) => (
            <span key={i} className="w" aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>
              {w}{i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <p className="lede">
          These ten apps and games began as our own ideas: a race analyst that works from lap times, an iPhone app for comparing home
          tours, a city builder you can play in your browser. Each one has a demo and a closer look at how we used AI to build it.
          If you have an idea of your own, we can help bring it to life the same way.
        </p>
        <div className="stats">
          <div><strong>{reduceMotion ? projects.length : <NumberTicker value={projects.length} delay={0.7} className={tick} />}</strong><span className="mono">Projects</span></div>
          <div><strong>{reduceMotion ? 3 : <NumberTicker value={3} delay={0.7} className={tick} />}</strong><span className="mono">Live today</span></div>
          <div><strong>{reduceMotion ? '4,700' : <NumberTicker value={4700} delay={0.7} className={tick} />}+</strong><span className="mono">Commits</span></div>
          <div><strong>{reduceMotion ? '3,200' : <NumberTicker value={3200} delay={0.7} className={tick} />}+</strong><span className="mono">Automated tests</span></div>
        </div>
      </div>
    </section>
  )
}

/** A looping clip of the product. It plays only while on screen; with reduced motion it stays a still. */
function Shot({ id }: { id: string }) {
  const s = SHOTS[id], p = byId[id]
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const video = ref.current?.querySelector('video')
    if (!video || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) video.play().catch(() => {}); else video.pause() },
      { threshold: 0.35 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])
  const label = `${p.name} in use`
  return (
    <div ref={ref} className={`frame ${s.frame}`}>
      {s.frame === 'browser' ? (
        reduceMotion
          ? <Safari url={s.url} imageSrc={s.poster} role="img" aria-label={label} />
          : <Safari url={s.url} videoSrc={s.video} poster={s.poster} role="img" aria-label={label} />
      ) : reduceMotion ? (
        <img src={s.poster} alt={label} />
      ) : (
        <video src={s.video} poster={s.poster} aria-label={label} loop muted playsInline preload="none" />
      )}
    </div>
  )
}

function Sheet({ p, i, n }: { p: Project; i: number; n: number }) {
  const shot = SHOTS[p.id]
  const [view, setView] = useState<'arch' | 'screen'>('arch')
  return (
    <section className="sheet" id={p.id}>
      <div className="wrap">
        <div className="sheet-head">
          <Scramble text={`Sheet ${pad(i + 1)} / ${pad(n)} · ${p.label}`} />
          <span className={`status ${p.statusClass}`}>{p.status}</span>
        </div>
        <div className="sheet-grid">
          <Reveal className="copy">
            <h3>{p.name}</h3>
            <p className="kind">{p.kind}</p>
            <p>{p.body}</p>
            <div className="ai">
              <span className="mono">Where AI is used</span>
              <p>{p.ai}</p>
            </div>
            <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
            {p.link && (
              <a className="visit" href={p.link.href} rel="noopener">{p.link.text} <span aria-hidden="true">↗</span></a>
            )}
            {p.fine && <p className="fine">{p.fine}</p>}
          </Reveal>
          <div className="vis">
            {shot && (
              <div className="vis-toggle" role="group" aria-label={`${p.name} view`}>
                <button type="button" className={view === 'arch' ? 'on' : undefined} aria-pressed={view === 'arch'} onClick={() => setView('arch')}>Architecture</button>
                <button type="button" className={view === 'screen' ? 'on' : undefined} aria-pressed={view === 'screen'} onClick={() => setView('screen')}>Product view</button>
              </div>
            )}
            {view === 'screen' && shot ? (
              <motion.div className="vis-screen" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }}>
                <Shot id={p.id} />
              </motion.div>
            ) : (
              <Plate k={p.diagram} />
            )}
            <Reveal as="ul" className="notes">
              {p.notes.map((note) => <li key={note}>{note}</li>)}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/** On desktop the sheets sit side by side and vertical scrolling moves them sideways. */
function Deck() {
  const deck = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const curRef = useRef(0)
  const [cur, setCur] = useState(0)
  const N = projects.length

  const goTo = (i: number, instant = false) => {
    const el = deck.current
    if (!el) return
    const k = Math.max(0, Math.min(N - 1, i))
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + k * window.innerHeight, behavior: reduceMotion || instant ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    const el = deck.current, tr = track.current
    if (!el || !tr) return
    const wide = window.matchMedia(DECK_QUERY)
    const top = () => el.getBoundingClientRect().top + window.scrollY
    let queued = false
    const update = () => {
      queued = false
      if (!wide.matches) { tr.style.transform = ''; return }
      const p = Math.max(0, Math.min(1, (window.scrollY - top()) / ((N - 1) * window.innerHeight)))
      const slide = (tr.firstElementChild as HTMLElement).offsetWidth
      tr.style.transform = `translate3d(${(-p * (N - 1) * slide).toFixed(1)}px,0,0)`
      const i = Math.round(p * (N - 1))
      if (i !== curRef.current) { curRef.current = i; setCur(i) }
    }
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update) } }
    const inDeck = () => {
      const y = window.scrollY - top()
      return wide.matches && y > -40 && y < (N - 1) * window.innerHeight + 40
    }
    const sheetIndex = (hash: string | null) => projects.findIndex((p) => `#${p.id}` === hash)
    const onKey = (ev: KeyboardEvent) => {
      if (!inDeck() || ev.metaKey || ev.ctrlKey || ev.altKey) return
      if (ev.key === 'ArrowRight' && curRef.current < N - 1) { ev.preventDefault(); goTo(curRef.current + 1) }
      if (ev.key === 'ArrowLeft' && curRef.current > 0) { ev.preventDefault(); goTo(curRef.current - 1) }
    }
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element).closest?.('a[href^="#"]')
      const i = a ? sheetIndex(a.getAttribute('href')) : -1
      if (i < 0 || !wide.matches) return
      ev.preventDefault()
      goTo(i)
      history.replaceState(null, '', a!.getAttribute('href'))
    }
    // Tabbing into a sheet that is off to the side brings that sheet on screen.
    const onFocus = (ev: FocusEvent) => {
      const sheet = (ev.target as Element).closest?.('.sheet')
      const i = sheet ? projects.findIndex((p) => p.id === sheet.id) : -1
      if (i >= 0 && i !== curRef.current && wide.matches) goTo(i)
    }
    tr.addEventListener('focusin', onFocus)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    update()
    // A link straight to a sheet: wait for fonts and images to settle the layout, then jump.
    const first = sheetIndex(location.hash)
    let live = true
    if (first >= 0 && wide.matches) {
      const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true }))
      // The browser also tries to scroll to the sheet itself once it exists, and lands on the first slide.
      // Go after it.
      Promise.all([loaded, document.fonts?.ready]).then(() => setTimeout(() => { if (live) { goTo(first, true); update() } }, 200))
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
      tr.removeEventListener('focusin', onFocus)
      live = false
    }
    // goTo only reads refs and constants
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [N])

  return (
    <div className="deck" id="deck" ref={deck} style={{ '--n': N } as React.CSSProperties}>
      {projects.map((p, i) => <i key={p.id} className="deck-snap" style={{ top: `${i * 100}vh` }} />)}
      <div className="deck-pin">
        <div className="deck-track" ref={track}>
          {projects.map((p, i) => <Sheet key={p.id} p={p} i={i} n={N} />)}
        </div>
        <div className="deck-hud">
          <div className="wrap">
            <span className="mono hud-count"><b>{pad(cur + 1)}</b> / {pad(N)} &nbsp;<span className="hud-name">{projects[cur].name}</span></span>
            <span className="hud-ticks">
              {projects.map((p, i) => (
                <button key={p.id} type="button" className={i === cur ? 'on' : undefined} aria-label={`Project ${i + 1}: ${p.name}`} onClick={() => goTo(i)} />
              ))}
            </span>
            <span className="hud-nav">
              <button type="button" aria-label="Previous project" disabled={cur === 0} onClick={() => goTo(cur - 1)}>←</button>
              <button type="button" aria-label="Next project" disabled={cur === N - 1} onClick={() => goTo(cur + 1)}>→</button>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function Method() {
  return (
    <section className="method" id="method">
      <div className="wrap">
        <p className="mono">Method</p>
        <h2>How we build with AI.</h2>
        <div className="rules">
          {rules.map((r) => (
            <Reveal key={r.n} as="article">
              <span className="mono">{r.n}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Small() {
  return (
    <section className="small">
      <div className="wrap">
        <p className="mono">Also built</p>
        <h2>Tools behind the projects.</h2>
        <div className="small-grid">
          {small.map((s) => (
            <Reveal key={s.title}>
              <span className="mono">{s.kind}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  // Cursor spotlight on rule cards and diagram plates.
  useEffect(() => {
    if (reduceMotion) return
    const onMove = (ev: PointerEvent) => {
      const t = (ev.target as Element).closest?.<HTMLElement>('.rules article, .plate')
      if (!t) return
      const r = t.getBoundingClientRect()
      t.style.setProperty('--mx', `${ev.clientX - r.left}px`)
      t.style.setProperty('--my', `${ev.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  // The page renders after load, so the browser's own jump to a #section finds nothing. Do it here.
  // Project sheets are handled by the deck.
  useEffect(() => {
    const el = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null
    if (el && !el.classList.contains('sheet')) el.scrollIntoView()
  }, [])

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Reel />
        <Deck />
        <Method />
        <Small />
        <section className="contact" id="contact">
          <div className="wrap">
            <p className="mono">Contact</p>
            <div className="contact-grid">
              <div>
                <h2>Talk to us about a project.</h2>
                <a className="cta" href="mailto:hello@northsouthlabs.co">hello@northsouthlabs.co <span aria-hidden="true">→</span></a>
              </div>
              <div className="about">
                <span className="mono">Who is behind it</span>
                <h3>{about.name}</h3>
                {about.body.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>&copy; 2026 North South Labs LLC</span>
          <span>Fort Lauderdale, FL &middot; northsouthlabs.co</span>
        </div>
      </footer>
    </>
  )
}
