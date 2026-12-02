import { useState } from 'react'
import { PROBLEM, SCOPE, RESEARCH_QUESTIONS, LIT, GAP, PIPELINE, TECH, CATS } from '../data.js'
import { Section, Card, Tabs, DataTable, Notice } from '../components/ui.jsx'

export default function Overview() {
  const [tab, setTab] = useState('Problem')
  const [strand, setStrand] = useState('All')
  const [step, setStep] = useState(0)
  const strands = ['All', ...new Set(LIT.map((l) => l.strand))]
  return (
    <Section kicker="Research overview" title="Problem, literature and method">
      <Tabs tabs={['Problem', 'Literature', 'Research gap', 'Methodology', 'Tech stack']} value={tab} onChange={setTab} />
      {tab === 'Problem' && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Problem statement"><p className="text-sm text-slate-700">{PROBLEM}</p></Card>
          <Card title="Scope"><ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">{SCOPE.map((s) => <li key={s}>{s}</li>)}</ul></Card>
          <Card title="Research questions"><ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">{RESEARCH_QUESTIONS.map((s) => <li key={s}>{s}</li>)}</ol></Card>
          <Card title="Four contextual categories" note="Themes the author attributes their difficulty to, not diagnoses.">
            <div className="flex flex-wrap gap-2">{CATS.map((c) => <span key={c.key} className="rounded-full px-3 py-1 text-xs font-medium text-white" style={{ background: c.color }}>{c.name}</span>)}</div>
          </Card>
        </div>)}
      {tab === 'Literature' && (<>
        <Tabs tabs={strands} value={strand} onChange={setStrand} />
        <DataTable columns={[{ key: 'ref', label: 'Ref' }, { key: 'cite', label: 'Work' }, { key: 'strand', label: 'Strand' }, { key: 'method', label: 'Method' }, { key: 'setting', label: 'Setting' }, { key: 'limit', label: 'Limitation' }]}
          rows={LIT.filter((l) => strand === 'All' || l.strand === strand)} />
        <p className="mt-2 text-xs text-slate-500">Condensed from Table I of the paper. "Authors n/a" marks entries cited as [Authors] in the paper. Strand labels group the paper's detection, temporal and community-level strands.</p>
      </>)}
      {tab === 'Research gap' && (<div className="space-y-4"><Card title="Gap"><p className="text-sm text-slate-700">{GAP}</p></Card>
        <Notice tone="indigo">The paper argues population-mean and sampling-noise baselines are needed to credit any gain to individual behaviour.</Notice></div>)}
      {tab === 'Methodology' && (
        <div className="grid gap-4 md:grid-cols-[240px_1fr]">
          <div className="flex gap-2 overflow-x-auto md:flex-col">{PIPELINE.map((p, i) => (
            <button key={p.name} onClick={() => setStep(i)} className={`whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-medium ring-1 ${step === i ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white ring-slate-200 hover:bg-brand-50'}`}>{i + 1}. {p.name}</button>))}</div>
          <Card title={PIPELINE[step].name}><p className="text-sm leading-relaxed text-slate-700">{PIPELINE[step].text}</p></Card>
        </div>)}
      {tab === 'Tech stack' && (<div className="grid gap-3 sm:grid-cols-2">{TECH.map(([a, b]) => <Card key={a} title={a}><p className="text-sm text-slate-600">{b}</p></Card>)}</div>)}
    </Section>
  )
}
