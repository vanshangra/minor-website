import { useState } from 'react'
import { CLASSIFIERS, PER_CLASS, UNCERTAINTY, DENSITY, FORECAST, MONTHWISE } from '../data.js'
import { Section, Card, Tabs, DataTable, Notice, chartTip } from '../components/ui.jsx'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts'

const f = (d = 4) => (v) => (v == null ? '—' : v.toFixed(d))
const TABLES = {
  'Classifier comparison': () => ({
    rows: CLASSIFIERS, x: 'model', metrics: ['Accuracy', 'Precision', 'Recall', 'F1', 'CV F1'],
    cols: [{ key: 'model', label: 'Model' }, ...['Accuracy', 'Precision', 'Recall', 'F1', 'CV F1'].map((k) => ({ key: k, label: k, fmt: f() }))],
    note: 'Weighted metrics on the 160-post test set (40 per class). CV F1 = 5-fold cross-validation on training data; not reported for BERT.'
  }),
  'Per-class F1': () => ({
    rows: PER_CLASS, x: 'cls', metrics: ['LR F1', 'BERT-2 F1', 'BERT-3 F1', 'BERT-2 recall', 'BERT-3 recall'],
    cols: [{ key: 'cls', label: 'Class' }, ...['LR F1', 'BERT-2 F1', 'BERT-3 F1', 'BERT-2 recall', 'BERT-3 recall'].map((k) => ({ key: k, label: k, fmt: f(3) }))],
    note: 'The paper reports per-class values for logistic regression and BERT only (none for the SVM).'
  }),
  'Change vs null': () => ({
    rows: DENSITY, x: 'density', metrics: ['observed', 'nul', 'excess'],
    cols: [{ key: 'density', label: 'Posts in sparser month' }, { key: 'transitions', label: 'Transitions', fmt: (v) => v.toLocaleString() }, { key: 'observed', label: 'Observed', fmt: f(3) }, { key: 'nul', label: 'Null', fmt: f(3) }, { key: 'excess', label: 'Excess', fmt: f(3) }, { key: 'nullShare', label: 'Null % of observed', fmt: (v) => v + '%' }],
    note: 'Total variation distance between consecutive active months. Null: stationary multinomial (20 replications).'
  }),
  'Forecasting': () => ({
    rows: FORECAST, x: 'model', metrics: ['MAE', 'RMSE'],
    cols: [{ key: 'model', label: 'Model' }, { key: 'MAE', label: 'MAE', fmt: f() }, { key: 'RMSE', label: 'RMSE', fmt: f() }, { key: 'maeGain', label: 'MAE vs persistence', fmt: (v) => (v == null ? '—' : `+${v}%`) }, { key: 'rmseGain', label: 'RMSE vs persistence', fmt: (v) => (v == null ? '—' : `+${v}%`) }],
    note: '2,970 test transitions, target months June–August 2022.'
  }),
  'Month-wise forecast': () => ({
    rows: MONTHWISE, x: 'month', metrics: ['persistence', 'ridge', 'maeGain', 'rmseGain'],
    cols: [{ key: 'month', label: 'Target month' }, { key: 'obs', label: 'Obs.' }, { key: 'persistence', label: 'Persistence MAE', fmt: f() }, { key: 'ridge', label: 'Ridge MAE', fmt: f() }, { key: 'maeGain', label: 'MAE gain', fmt: (v) => v + '%' }, { key: 'rmseGain', label: 'RMSE gain', fmt: (v) => v + '%' }],
    note: 'RMSE gains here are averages of per-observation RMSE, so they are not directly comparable with the pooled 21.5% in the forecasting table.'
  })
}
const COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#f43f5e']

export default function Results() {
  const [tab, setTab] = useState('Classifier comparison')
  const [hidden, setHidden] = useState([])
  const t = TABLES[tab]()
  const metrics = t.metrics.filter((m) => !hidden.includes(m))
  const toggle = (m) => setHidden((h) => (h.includes(m) ? h.filter((x) => x !== m) : [...h, m]))
  const label = (m) => (m === 'nul' ? 'null' : m)
  return (
    <Section kicker="Results dashboard" title="Results explorer">
      <Tabs tabs={Object.keys(TABLES)} value={tab} onChange={(v) => { setTab(v); setHidden([]) }} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Chart" note="Click a metric to show or hide it.">
          <div className="mb-3 flex flex-wrap gap-2">{t.metrics.map((m, i) => (
            <button key={m} onClick={() => toggle(m)} className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${hidden.includes(m) ? 'bg-white text-slate-400 ring-slate-200' : 'text-white'}`} style={hidden.includes(m) ? {} : { background: COLORS[i % 5] }}>{label(m)}</button>))}</div>
          <div className="h-72"><ResponsiveContainer>
            <BarChart data={t.rows}><CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey={t.x} fontSize={10} interval={0} /><YAxis fontSize={11} /><Tooltip {...chartTip} /><Legend />
              {metrics.map((m) => <Bar key={m} dataKey={m} name={label(m)} fill={COLORS[t.metrics.indexOf(m) % 5]} radius={[4, 4, 0, 0]} />)}
            </BarChart></ResponsiveContainer></div>
        </Card>
        <Card title={tab} note={t.note}><DataTable columns={t.cols} rows={t.rows} highlight={(r) => r.model === 'Ridge (α = 1)' || r.density === 'All'} /></Card>
      </div>
      {tab === 'Classifier comparison' && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Card title="Sampling uncertainty of the test set" note="Table 12 of the report."><DataTable sortable={false} columns={[{ key: 0, label: 'Quantity' }, { key: 1, label: 'Value' }]} rows={UNCERTAINTY} /></Card>
          <Notice>The reported difference between BERT (3 epochs) and the SVM is 0.0031 weighted F1, about 0.09 standard errors. The evidence supports "comparable performance", not "BERT is better". The paper's text also quotes a 0.013 F1 gap in places; this site uses the table values.</Notice>
        </div>)}
    </Section>
  )
}
