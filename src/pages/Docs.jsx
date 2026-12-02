import { useState } from 'react'
import { Section, Card, Tabs, Notice } from '../components/ui.jsx'

const base = import.meta.env.BASE_URL
const CHAPTERS = ['1 Introduction', '2 Problem Statement', '3 Literature Review', '4 Research Methodology', '5 Analysis and Research Implementation', '6 Results and Discussion', '7 Summary and Conclusion', '8 Limitations, Ethics and Future Work', 'Appendices: reproducibility checklist, ethics note, glossary']
export default function Docs() {
  const [tab, setTab] = useState('Research paper')
  return (
    <Section kicker="Documentation" title="Paper and project report">
      <Tabs tabs={['Research paper', 'Project report']} value={tab} onChange={setTab} />
      {tab === 'Research paper' ? (
        <Card title="Research paper (PDF, 10 pages)">
          <div className="mb-3 flex gap-3"><a className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white" href={`${base}docs/research-paper.pdf`} download>Download PDF</a>
            <a className="rounded-xl px-4 py-2 text-sm font-semibold ring-1 ring-slate-300" href={`${base}docs/research-paper.pdf`} target="_blank" rel="noreferrer">Open in new tab</a></div>
          <iframe title="Research paper" src={`${base}docs/research-paper.pdf`} className="h-[70vh] w-full rounded-xl border border-slate-200" />
        </Card>) : (
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Project report (Word .docx)" note="Word files cannot be previewed in the browser.">
            <a className="inline-block rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white" href={`${base}docs/project-report.docx`} download>Download report</a>
          </Card>
          <Card title="Report chapters"><ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">{CHAPTERS.map((c) => <li key={c}>{c}</li>)}</ol></Card>
          <div className="md:col-span-2"><Notice tone="indigo">Chapter titles are taken from the report's headings; chapter 8 and the appendices were not read in detail for this site.</Notice></div>
        </div>)}
    </Section>
  )
}
