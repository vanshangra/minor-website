import { useEffect, useRef, useState } from 'react'

export const Section = ({ title, kicker, children }) => (
  <section className="mb-12 animate-rise">
    {kicker && <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-brand-500">{kicker}</p>}
    {title && <h2 className="mb-4 text-2xl font-bold sm:text-3xl">{title}</h2>}
    {children}
  </section>
)
export const Card = ({ title, note, children, className = '' }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
    {title && <h3 className="mb-1 text-base font-semibold">{title}</h3>}
    {note && <p className="mb-3 text-xs text-slate-500">{note}</p>}
    {children}
  </div>
)
export const Notice = ({ children, tone = 'amber' }) => (
  <div className={`rounded-xl border p-3 text-sm ${tone === 'amber' ? 'border-amber-200 bg-amber-50 text-amber-900' : 'border-brand-100 bg-brand-50 text-brand-700'}`}>{children}</div>
)
export const Tabs = ({ tabs, value, onChange }) => (
  <div className="mb-5 flex flex-wrap gap-2" role="tablist">
    {tabs.map((t) => (
      <button key={t} role="tab" aria-selected={value === t} onClick={() => onChange(t)}
        className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${value === t ? 'bg-brand-600 text-white shadow' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-brand-50'}`}>{t}</button>
    ))}
  </div>
)
export function Counter({ value }) {
  const [n, setN] = useState(0)
  const ref = useRef()
  useEffect(() => {
    let raf, start
    const step = (t) => { start ??= t; const p = Math.min((t - start) / 900, 1); setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])
  return <span ref={ref}>{n.toLocaleString()}</span>
}
export const Stat = ({ label, value }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="font-serif text-2xl font-bold text-brand-600 sm:text-3xl"><Counter value={value} /></div>
    <div className="mt-1 text-xs text-slate-500">{label}</div>
  </div>
)
export function DataTable({ columns, rows, sortable = true, highlight }) {
  const [sort, setSort] = useState(null)
  const data = sort ? [...rows].sort((a, b) => (a[sort.k] > b[sort.k] ? 1 : -1) * sort.d) : rows
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-xs uppercase text-slate-600">
          <tr>{columns.map((c) => (
            <th key={c.key} className={`px-3 py-2 ${sortable ? 'cursor-pointer select-none' : ''}`}
              onClick={() => sortable && setSort((s) => ({ k: c.key, d: s?.k === c.key ? -s.d : 1 }))}>
              {c.label}{sort?.k === c.key ? (sort.d === 1 ? ' ▲' : ' ▼') : ''}
            </th>))}</tr>
        </thead>
        <tbody>
          {data.map((r, i) => (
            <tr key={i} className={`border-t border-slate-100 ${highlight?.(r) ? 'bg-brand-50 font-medium' : ''}`}>
              {columns.map((c) => <td key={c.key} className="px-3 py-2">{c.fmt ? c.fmt(r[c.key], r) : r[c.key] ?? '—'}</td>)}
            </tr>))}
        </tbody>
      </table>
    </div>
  )
}
export const chartTip = { contentStyle: { borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 } }
