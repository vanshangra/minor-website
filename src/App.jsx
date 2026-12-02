import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Overview from './pages/Overview.jsx'
import Results from './pages/Results.jsx'
import Analytics from './pages/Analytics.jsx'
import Findings from './pages/Findings.jsx'
import Docs from './pages/Docs.jsx'
import Process from './pages/Process.jsx'
import Simulation from './pages/Simulation.jsx'
import Support from './pages/Support.jsx'

const PAGES = [
  ['home', 'Home', Home], ['overview', 'Overview', Overview], ['process', 'How It Works', Process], ['simulation', 'Live Demo', Simulation],
  ['results', 'Results', Results], ['analytics', 'Analytics', Analytics], ['findings', 'Findings', Findings], ['docs', 'Docs', Docs], ['support', 'Wellbeing Support', Support]
]
const fromHash = () => (PAGES.find((p) => p[0] === location.hash.slice(1)) ? location.hash.slice(1) : 'home')

export default function App() {
  const [page, setPage] = useState(fromHash())
  const [open, setOpen] = useState(false)
  useEffect(() => { const h = () => setPage(fromHash()); addEventListener('hashchange', h); return () => removeEventListener('hashchange', h) }, [])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }) }, [page])
  const go = (id) => { location.hash = id; setOpen(false) }
  const Page = PAGES.find((p) => p[0] === page)[2]
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button onClick={() => go('home')} className="font-serif text-lg font-bold text-ink">Mental-Health Trajectories<span className="text-brand-500">.</span></button>
          <nav className="hidden gap-1 xl:flex">
            {PAGES.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${page === id ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`}>{label}</button>))}
          </nav>
          <button className="rounded-lg p-2 ring-1 ring-slate-200 xl:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        </div>
        {open && <nav className="flex flex-col border-t border-slate-100 bg-white p-2 xl:hidden">
          {PAGES.map(([id, label]) => <button key={id} onClick={() => go(id)} className={`rounded-lg px-3 py-2 text-left text-sm ${page === id ? 'bg-brand-50 text-brand-700' : ''}`}>{label}</button>)}
        </nav>}
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8"><Page go={go} /></main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        Research-only, non-clinical. Categories are contextual themes, not diagnoses. All figures are from the authors' paper and report.
        <button onClick={() => go('support')} className="ml-2 font-semibold text-brand-600 underline">Looking for support?</button>
      </footer>
    </div>
  )
}
