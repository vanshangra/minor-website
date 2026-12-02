import { FINDINGS, RQ_ANSWERS, LIMITS, FUTURE } from '../data.js'
import { Section, Card, Notice } from '../components/ui.jsx'

export default function Findings() {
  return (
    <>
      <Section kicker="Key findings" title="What the evidence supports">
        <div className="grid gap-3 md:grid-cols-2">{FINDINGS.map(([t, d], i) => <Card key={t} title={`${i + 1}. ${t}`}><p className="text-sm text-slate-600">{d}</p></Card>)}</div>
      </Section>
      <Section title="Answers to the research questions"><div className="space-y-2">{RQ_ANSWERS.map(([q, a]) => (
        <div key={q} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm"><b className="w-10 shrink-0 text-brand-600">{q}</b><span>{a}</span></div>))}</div></Section>
      <Section title="Conclusion"><Notice tone="indigo">The main contribution is an audited pipeline plus an account of when its outputs can be trusted. Sampling-noise and population-mean baselines are not optional checks for longitudinal analysis of thin social-media activity. This does not show individual trajectories are absent; at this posting density and label quality, measurement is not sharp enough to see them clearly.</Notice></Section>
      <div className="grid gap-6 md:grid-cols-2">
        <Section title="Limitations"><div className="space-y-2">{LIMITS.map(([t, d]) => <Card key={t} title={t}><p className="text-sm text-slate-600">{d}</p></Card>)}</div></Section>
        <Section title="Future scope"><ul className="space-y-2">{FUTURE.map((f) => <li key={f} className="rounded-xl border border-slate-200 bg-white p-3 text-sm">{f}</li>)}</ul></Section>
      </div>
    </>
  )
}
