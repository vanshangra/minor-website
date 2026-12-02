import { useEffect, useRef, useState } from 'react'
import { createSim, CATS, LANES, X, W, H } from '../sim.js'
import { Section, Card, Notice } from '../components/ui.jsx'

const STAGE_LABELS = [[24, '1 Raw posts'], [X.audit, '2 Audit'], [X.cohort, '3 Cohort filter'], [X.clf, '4 SVM classifier'], [790, '5 Monthly profile']]

export function draw(ctx, s) {
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, '#0b1020'); g.addColorStop(1, '#1e1b4b')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = 'rgba(148,163,184,.07)'; ctx.lineWidth = 1
  for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke() }
  ctx.font = '600 11px Inter, sans-serif'; ctx.textAlign = 'left'
  for (const [x, t] of STAGE_LABELS) { ctx.fillStyle = '#a5b4fc'; ctx.fillText(t, x, 28) }
  for (const x of [X.audit, X.cohort]) { ctx.strokeStyle = 'rgba(165,180,252,.5)'; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(x, 44); ctx.lineTo(x, 400); ctx.stroke(); ctx.setLineDash([]) }
  ctx.fillStyle = 'rgba(99,102,241,.14)'; ctx.strokeStyle = 'rgba(165,180,252,.45)'
  ctx.beginPath(); ctx.roundRect(X.clf - 12, 60, 118, 320, 16); ctx.fill(); ctx.stroke()
  CATS.forEach((c, i) => {
    ctx.strokeStyle = c.c + '55'; ctx.beginPath(); ctx.moveTo(X.clf + 106, LANES[i]); ctx.lineTo(X.end + 8, LANES[i]); ctx.stroke()
    ctx.fillStyle = c.c; ctx.font = '600 10px Inter, sans-serif'; ctx.fillText(c.n, X.clf + 112, LANES[i] - 8)
  })
  // profile panel
  ctx.fillStyle = 'rgba(15,23,42,.65)'; ctx.strokeStyle = 'rgba(165,180,252,.35)'
  ctx.beginPath(); ctx.roundRect(790, 44, 196, 352, 16); ctx.fill(); ctx.stroke()
  const tot = s.counts.reduce((a, b) => a + b, 0) || 1
  ctx.fillStyle = '#e2e8f0'; ctx.font = '600 11px Inter, sans-serif'; ctx.fillText('Profile (share of posts)', 806, 66)
  CATS.forEach((c, i) => {
    const x = 806 + i * 44, base = 340, hh = (s.counts[i] / tot) * 440
    ctx.setLineDash([3, 3]); ctx.strokeStyle = 'rgba(226,232,240,.55)'; ctx.strokeRect(x, base - c.mean * 440, 32, c.mean * 440); ctx.setLineDash([])
    ctx.fillStyle = c.c; ctx.shadowColor = c.c; ctx.shadowBlur = 12 * s.pulse + 4
    ctx.beginPath(); ctx.roundRect(x, base - hh, 32, Math.max(hh, 1), 4); ctx.fill(); ctx.shadowBlur = 0
    ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'center'; ctx.font = '600 10px Inter, sans-serif'
    ctx.fillText(((s.counts[i] / tot) * 100).toFixed(0) + '%', x + 16, base - hh - 6); ctx.fillText(c.s, x + 16, base + 16)
    ctx.textAlign = 'left'
  })
  ctx.fillStyle = '#94a3b8'; ctx.font = '10px Inter, sans-serif'
  ctx.fillText('Dashed = training-period mean profile', 806, 372); ctx.fillText('(what ridge mostly reproduces)', 806, 385)
  ctx.globalCompositeOperation = 'lighter'
  for (const p of s.ps) {
    ctx.globalAlpha = p.a * 0.18; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, 6.3); ctx.fill()
    ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x, p.y, 2.5, 0, 6.3); ctx.fill()
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'
}

export default function Simulation() {
  const ref = useRef(), sim = useRef(createSim())
  const [play, setPlay] = useState(() => typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [speed, setSpeed] = useState(1)
  const [hud, setHud] = useState({})
  const live = useRef({ play, speed }); live.current = { play, speed }
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2)
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr)
    let raf, last = performance.now()
    const loop = (t) => { const dt = (t - last) / 1000; last = t; if (live.current.play) sim.current.step(dt, live.current.speed); draw(ctx, sim.current); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    const iv = setInterval(() => { const s = sim.current; setHud({ spawned: s.spawned, dup: s.dup, filtered: s.filtered, kept: s.kept }) }, 250)
    return () => { cancelAnimationFrame(raf); clearInterval(iv) }
  }, [])
  const chips = [['Posts entered', hud.spawned, '#cbd5e1'], ['Removed in audit', hud.dup, '#fb7185'], ['Filtered out (not in cohort)', hud.filtered, '#94a3b8'], ['Kept & classified', hud.kept, '#818cf8']]
  return (
    <>
      <Section kicker="Live demo" title="The pipeline, running">
        <Card className="!p-3 sm:!p-5">
          <div className="overflow-x-auto rounded-2xl"><canvas ref={ref} aria-label="Animated schematic of the pipeline" className="block w-full min-w-[760px] rounded-2xl" style={{ aspectRatio: `${W}/${H}` }} /></div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button onClick={() => setPlay(!play)} className="rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white">{play ? 'Pause' : 'Play'}</button>
            <button onClick={() => sim.current.reset()} className="rounded-lg px-3 py-1.5 text-sm ring-1 ring-slate-300">Reset</button>
            <label className="flex items-center gap-2 text-sm">Speed <input type="range" min="0.5" max="3" step="0.5" value={speed} onChange={(e) => setSpeed(+e.target.value)} className="accent-indigo-600" /><b>{speed}×</b></label>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">{chips.map(([l, v, c]) => (
            <div key={l} className="rounded-xl border border-slate-200 p-3"><div className="font-serif text-xl font-bold" style={{ color: c }}>{(v ?? 0).toLocaleString()}</div><div className="text-xs text-slate-500">{l}</div></div>))}</div>
        </Card>
        <div className="mt-4"><Notice>This is a schematic. Each dot stands for a post, but no real posts are shown. The shares follow the paper: about 2.4% of raw rows removed in audit (duplicates and "[deleted]"), about 11.9% of cleaned posts in the cohort, and category shares of 14.5 / 8.4 / 42.7 / 34.4% from the SVM's cohort predictions.</Notice></div>
      </Section>
      <Section title="What you are watching">
        <div className="grid gap-3 md:grid-cols-2">{[
          ['Audit gate', 'Duplicate rows and the "[deleted]" pseudo-user are removed (red dots).'],
          ['Cohort filter', 'Only users with at least 10 posts over at least 4 months stay (grey dots fall away).'],
          ['Classifier', 'Each kept post is sent to one of four contextual categories (colour = category).'],
          ['Profile panel', 'Predictions pile up into category shares. The dashed outlines show the training-period mean profile; the forecaster ridge mostly shrinks toward it, as the paper finds.']
        ].map(([t, d]) => <Card key={t} title={t}><p className="text-sm text-slate-600">{d}</p></Card>)}</div>
      </Section>
    </>
  )
}
