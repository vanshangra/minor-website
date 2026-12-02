import { useEffect, useState } from 'react'
import { Section, Card, Notice } from '../components/ui.jsx'

const CAT_COLORS = ['#f59e0b', '#8b5cf6', '#0ea5e9', '#10b981']
// Every number below comes from the paper/report.
const STAGES = [
  { name: 'Raw data', text: 'Forty monthly files from five subreddits, January–August 2022.', bars: [{ l: 'Raw rows', v: 389387, max: 389387 }], out: '389,387 rows' },
  { name: 'Audit & clean', text: 'A byte-identical June copy and other duplicates are removed (8,867 rows, 8,754 from June), then 592 "[deleted]" posts.', bars: [{ l: 'Raw rows', v: 389387, max: 389387, dim: true }, { l: 'After de-duplication', v: 380520, max: 389387 }, { l: 'Without "[deleted]"', v: 379928, max: 389387 }], out: '379,928 posts · 205,458 authors' },
  { name: 'Select cohort', text: 'Keep users with at least 10 posts across at least 4 months.', bars: [{ l: 'All cleaned posts', v: 379928, max: 379928, dim: true }, { l: 'Cohort posts', v: 45285, max: 379928 }], out: '2,140 users · 45,285 posts' },
  { name: 'Classify posts', text: 'The linear SVM (trained on 799 labelled posts) assigns every cohort post to one of four categories.', bars: [{ l: 'Drug and Alcohol', v: 6578, max: 19346, c: 0 }, { l: 'Early Life', v: 3799, max: 19346, c: 1 }, { l: 'Personality', v: 19346, max: 19346, c: 2 }, { l: 'Trauma and Stress', v: 15562, max: 19346, c: 3 }], out: '45,285 labelled posts' },
  { name: 'Build profiles', text: 'Predictions become monthly category proportions per user. Inactive months stay missing, not zero.', bars: [{ l: 'Active user-months', v: 11555, max: 17120 }, { l: 'Empty cells (missing)', v: 5565, max: 17120, dim: true }], out: '2,140 × 8 = 17,120 cells' },
  { name: 'Measure change', text: 'Total variation distance between consecutive active months, compared with a stationary multinomial null.', bars: [{ l: 'Observed change', v: 0.497, max: 0.6 }, { l: 'Null (sampling alone)', v: 0.452, max: 0.6, dim: true }], out: '7,891 transitions · ~91% explained by null' },
  { name: 'Forecast', text: 'Ridge regression is trained on 4,921 transitions (Feb–May targets) and tested on 2,970 (Jun–Aug). Lower RMSE is better.', bars: [{ l: 'Persistence RMSE', v: 0.3935, max: 0.4, dim: true }, { l: 'Population-mean RMSE', v: 0.3151, max: 0.4 }, { l: 'Ridge RMSE', v: 0.3087, max: 0.4, c: 2 }], out: 'Ridge −21.5% vs persistence; mean alone −19.9%' }
]
const MEAN = [0.142, 0.09, 0.42, 0.348] // training-period mean profile from the paper

function simulate(n) {
  const draw = () => { const c = [0, 0, 0, 0]; for (let i = 0; i < n; i++) { let r = Math.random(), k = 0; while (k < 3 && r > MEAN[k]) { r -= MEAN[k]; k++ } c[k]++ } return c.map((x) => x / n) }
  let t = 0; const R = 3000
  for (let i = 0; i < R; i++) { const a = draw(), b = draw(); t += a.reduce((s, x, j) => s + Math.abs(x - b[j]), 0) / 2 }
  return t / R
}

export default function Process() {
  const [step, setStep] = useState(0)
  const [play, setPlay] = useState(true)
  const [on, setOn] = useState(false)
  const [n, setN] = useState(1)
  const [sim, setSim] = useState(() => simulate(1))
  const st = STAGES[step]
  useEffect(() => { setOn(false); const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t) }, [step])
  useEffect(() => { if (!play) return; const t = setInterval(() => setStep((s) => (s + 1) % STAGES.length), 4200); return () => clearInterval(t) }, [play])
  useEffect(() => { setSim(simulate(n)) }, [n])
  return (
    <>
      <Section kicker="How it works" title="How the results are made">
        <Card>
          <div className="mb-4 flex items-center gap-2">
            {STAGES.map((s, i) => (
              <button key={s.name} onClick={() => { setStep(i); setPlay(false) }} aria-label={s.name}
                className="group relative h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
                <span className="absolute inset-y-0 left-0 bg-brand-500 transition-all duration-500" style={{ width: i <= step ? '100%' : '0%' }} />
              </button>))}
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">{step + 1}. {st.name}</h3>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{st.out}</span>
          </div>
          <p className="mt-1 mb-5 text-sm text-slate-600">{st.text}</p>
          <div className="space-y-3">{st.bars.map((b) => (
            <div key={b.l}>
              <div className="mb-1 flex justify-between text-xs text-slate-600"><span>{b.l}</span><span className="font-semibold">{b.v < 1 ? b.v.toFixed(b.v < 0.4 ? 4 : 3) : b.v.toLocaleString()}</span></div>
              <div className="h-5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: on ? `${Math.max((b.v / b.max) * 100, 0.8)}%` : '0%', background: b.c != null ? CAT_COLORS[b.c] : b.dim ? '#94a3b8' : '#4f46e5' }} />
              </div>
            </div>))}</div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button onClick={() => setStep((step + STAGES.length - 1) % STAGES.length)} className="rounded-lg px-3 py-1.5 text-sm ring-1 ring-slate-300">← Back</button>
            <button onClick={() => setPlay(!play)} className="rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white">{play ? 'Pause' : 'Play'}</button>
            <button onClick={() => { setStep((step + 1) % STAGES.length); setPlay(false) }} className="rounded-lg px-3 py-1.5 text-sm ring-1 ring-slate-300">Next →</button>
            <button onClick={() => { setStep(0); setPlay(true) }} className="ml-auto text-xs text-slate-500 underline">Restart</button>
          </div>
        </Card>
      </Section>

      <Section kicker="Why the noise floor matters" title="Try it: sparse posting looks like change">
        <Card title="Illustrative simulation" note="Not a result from the paper. A user with a perfectly stable profile (the training-period mean) posts n times in each of two months; we measure the profile change that sampling alone creates.">
          <label className="text-sm font-medium">Posts per month: <b className="text-brand-600">{n}</b>
            <input type="range" min="1" max="20" value={n} onChange={(e) => setN(+e.target.value)} className="mt-2 w-full accent-indigo-600" /></label>
          <div className="mt-3 h-6 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-amber-500 transition-all duration-500" style={{ width: `${sim * 100}%` }} /></div>
          <p className="mt-2 text-sm">Simulated change with <b>zero</b> real behavioural change: <b>{sim.toFixed(3)}</b></p>
          <p className="mt-1 text-xs text-slate-500">The paper's own null (using each user's pooled profile and real post counts) gives 0.565 for 1-post months down to 0.263 for 5+ post months. This toy version uses one shared profile, so values differ slightly, but the same shape appears: change falls as posts per month rise.</p>
        </Card>
        <div className="mt-4"><Notice tone="indigo">That is why 0.497 observed change sits so close to the 0.452 null: most "change" is thin sampling.</Notice></div>
      </Section>
    </>
  )
}
