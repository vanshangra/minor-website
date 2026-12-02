import { TITLE, AUTHORS, GUIDANCE, DEPT, STATS, OBJECTIVES, HIGHLIGHTS, FUNNEL } from '../data.js'
import { Section, Card, Stat, Notice, chartTip } from '../components/ui.jsx'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Home({ go }) {
  return (
    <>
      <div className="mb-10 rounded-3xl bg-gradient-to-br from-ink via-brand-700 to-brand-500 p-6 text-white shadow-xl sm:p-10 animate-rise">
        <p className="mb-3 text-xs uppercase tracking-widest text-brand-100">Research Project</p>
        <h1 className="!text-white text-2xl font-bold leading-tight sm:text-4xl">{TITLE}</h1>
        <p className="mt-4 text-sm text-brand-100">{AUTHORS.join(' · ')}</p>
        <p className="mt-1 text-sm text-brand-100">{GUIDANCE}</p>
        <p className="mt-1 text-xs text-brand-100/80">{DEPT}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => go('results')} className="rounded-xl bg-white px-5 py-2 text-sm font-semibold text-brand-700">Explore results</button>
          <button onClick={() => go('docs')} className="rounded-xl px-5 py-2 text-sm font-semibold ring-1 ring-white/50">Read the paper</button>
        </div>
      </div>
      <Notice>This is a research analysis of contextual themes in public posts. It is not a diagnostic or clinical prediction system.</Notice>

      <div className="mt-10"><Section kicker="At a glance" title="Dataset statistics">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{STATS.map((s) => <Stat key={s.label} {...s} />)}</div>
      </Section></div>

      <Section kicker="Abstract" title="Summary">
        <Card>
          <p className="text-sm leading-relaxed text-slate-700">
            Most computational mental-health work on social media classifies a single post or a user at one point in time. This project builds a three-stage pipeline: it classifies Reddit posts into four contextual categories (Drug and Alcohol, Early Life, Personality, Trauma and Stress), accumulates predictions into monthly category profiles per user, and forecasts each user's next-month profile. A classifier chosen on 799 labelled posts was applied to 379,928 posts from five mental-health subreddits (January–August 2022), from which a cohort of 2,140 users (45,285 posts) was drawn. Month-to-month profile change averaged 0.497, but a resampling null with each user's profile held fixed gave 0.452, so roughly nine-tenths of observed change is what sparse posting alone would create. A ridge forecaster cut RMSE by 21.5% against naive persistence, but a population-mean baseline already achieved most of that gain (RMSE 0.3151 vs 0.3087).
          </p>
          <p className="mt-2 text-xs text-slate-500">Condensed from the paper's abstract.</p>
        </Card>
      </Section>

      <Section kicker="Data flow" title="From raw rows to cohort">
        <Card note="Post counts at each stage (log scale).">
          <div className="h-64"><ResponsiveContainer>
            <BarChart data={FUNNEL} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" scale="log" domain={[10000, 'auto']} tickFormatter={(v) => v.toLocaleString()} fontSize={11} />
              <YAxis type="category" dataKey="stage" width={150} fontSize={11} />
              <Tooltip {...chartTip} formatter={(v) => v.toLocaleString()} />
              <Bar dataKey="n" fill="#4f46e5" radius={6} />
            </BarChart></ResponsiveContainer></div>
        </Card>
      </Section>

      <Section kicker="Objectives" title="What the project set out to do">
        <ol className="grid gap-3 md:grid-cols-2">{OBJECTIVES.map((o, i) => (
          <li key={i} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 font-semibold text-brand-600">{i + 1}</span>{o}</li>))}
        </ol>
      </Section>

      <Section kicker="Highlights" title="Key highlights">
        <div className="grid gap-3 md:grid-cols-2">{HIGHLIGHTS.map((h) => <Card key={h.title} title={h.title}><p className="text-sm text-slate-600">{h.text}</p></Card>)}</div>
      </Section>
    </>
  )
}
