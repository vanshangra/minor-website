import { useState } from 'react'
import { PER_CLASS, FEATURES, SHIFT, MONTHLY_RANGES, DENSITY, GROUPS, CHANGE_STATS, FORECAST, MONTHWISE, RIDGE_INTERCEPT, DECOMP } from '../data.js'
import { Section, Card, Tabs, Notice, DataTable, chartTip } from '../components/ui.jsx'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

const H = 'h-72'
export default function Analytics() {
  const [tab, setTab] = useState('Classification')
  const [cls, setCls] = useState('Drug and Alcohol')
  const [dens, setDens] = useState('All')
  const [metric, setMetric] = useState('RMSE')
  const d = DENSITY.find((x) => x.density === dens)
  return (
    <Section kicker="Visual analytics" title="Classification, trends, trajectories and forecasts">
      <Tabs tabs={['Classification', 'Temporal trends', 'User trajectories', 'Forecasting']} value={tab} onChange={setTab} />

      {tab === 'Classification' && (<div className="grid gap-4 lg:grid-cols-2">
        <Card title="Per-class F1" note="Personality and Trauma and Stress are where BERT is unstable between 2 and 3 epochs.">
          <div className={H}><ResponsiveContainer><BarChart data={PER_CLASS}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="cls" fontSize={10} interval={0} /><YAxis domain={[0, 1]} fontSize={11} /><Tooltip {...chartTip} /><Legend />
            <Bar dataKey="LR F1" fill="#94a3b8" radius={[4, 4, 0, 0]} /><Bar dataKey="BERT-2 F1" fill="#4f46e5" radius={[4, 4, 0, 0]} /><Bar dataKey="BERT-3 F1" fill="#0ea5e9" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Top logistic-regression features" note="Weights shown only where the paper gives them; other terms are listed in the paper's feature ranking without weights.">
          <Tabs tabs={Object.keys(FEATURES)} value={cls} onChange={setCls} />
          <div className="flex flex-wrap gap-2">{FEATURES[cls].map(([w, v]) => <span key={w} className="rounded-lg bg-brand-50 px-3 py-1 text-sm text-brand-700">{w}{v ? <b className="ml-1">{v}</b> : null}</span>)}</div>
          {cls === 'Personality' && <p className="mt-3 text-xs text-slate-500">Maximum weight 0.83 (vs 2.0–2.3 for the two lexical classes): generic first-person words.</p>}
        </Card>
        <Card title="Training prior vs predictions on the cohort" note="% of posts. Training set was balanced at ~25% each; cohort has 45,285 SVM-labelled posts." className="lg:col-span-2">
          <div className={H}><ResponsiveContainer><BarChart data={SHIFT}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="cat" fontSize={11} /><YAxis unit="%" fontSize={11} /><Tooltip {...chartTip} /><Legend />
            <Bar dataKey="training" name="Training %" fill="#cbd5e1" radius={[4, 4, 0, 0]} /><Bar dataKey="predicted" name="Predicted %" fill="#4f46e5" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Card></div>)}

      {tab === 'Temporal trends' && (<div className="space-y-4">
        <Card title="Monthly population profile ranges, Jan–Aug 2022" note="The paper reports only the min–max range per category across the eight months (no trend), not each month's value.">
          <div className={H}><ResponsiveContainer><BarChart data={MONTHLY_RANGES.map((r) => ({ ...r, range: [r.min, r.max] }))} layout="vertical" margin={{ left: 30 }}>
            <XAxis type="number" domain={[0, 0.5]} fontSize={11} /><YAxis type="category" dataKey="cat" width={120} fontSize={11} /><Tooltip {...chartTip} formatter={(v) => v.join(' – ')} />
            <Bar dataKey="range" fill="#4f46e5" radius={6} /></BarChart></ResponsiveContainer></div>
        </Card>
        <Notice tone="indigo">Monthly mean profile change ranged only from 0.488 (February) to 0.513 (May). Per-month values beyond these two are not reported in the documents, so no monthly line chart is shown.</Notice></div>)}

      {tab === 'User trajectories' && (<div className="grid gap-4 lg:grid-cols-2">
        <Card title="Trajectory groups" note="Quartile cut-points of each user's mean change (2,134 users with transitions).">
          <div className={H}><ResponsiveContainer><PieChart><Pie data={GROUPS} dataKey="users" nameKey="name" innerRadius={55} outerRadius={95} label={(e) => `${e.name}: ${e.users}`}>{GROUPS.map((g) => <Cell key={g.name} fill={g.color} />)}</Pie><Tooltip {...chartTip} /></PieChart></ResponsiveContainer></div>
          <p className="text-xs text-slate-500">Representative users: mean change 0.270 (7 transitions), 0.500 (5), 0.725 (6). The individual trajectories are shown only as figures in the report, not as tabulated data.</p>
        </Card>
        <Card title="Change by posting density" note="Pick a density bucket for details.">
          <Tabs tabs={DENSITY.map((x) => x.density)} value={dens} onChange={setDens} />
          <div className="h-52"><ResponsiveContainer><BarChart data={[{ n: 'Observed', v: d.observed }, { n: 'Null', v: d.nul }, { n: 'Excess', v: d.excess }]}><XAxis dataKey="n" fontSize={11} /><YAxis domain={[0, 0.7]} fontSize={11} /><Tooltip {...chartTip} /><Bar dataKey="v" fill="#4f46e5" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
          <p className="text-xs text-slate-500">{d.transitions.toLocaleString()} transitions · null is {d.nullShare}% of observed</p>
        </Card>
        <Card title="Observed vs null across densities" className="lg:col-span-2">
          <div className={H}><ResponsiveContainer><LineChart data={DENSITY.filter((x) => x.density !== 'All')}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="density" fontSize={11} /><YAxis domain={[0, 0.7]} fontSize={11} /><Tooltip {...chartTip} /><Legend />
            <Line dataKey="observed" stroke="#4f46e5" strokeWidth={2} /><Line dataKey="nul" name="null" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 4" /></LineChart></ResponsiveContainer></div>
        </Card>
        <Card title="Change statistics" className="lg:col-span-2"><DataTable sortable={false} columns={[{ key: 0, label: 'Statistic' }, { key: 1, label: 'Value' }]} rows={CHANGE_STATS} /></Card>
        <div className="lg:col-span-2"><Notice>High-change users are enriched for users who post once or twice a month; groups partly sort users by activity level (density-confounded).</Notice></div></div>)}

      {tab === 'Forecasting' && (<div className="grid gap-4 lg:grid-cols-2">
        <Card title="Forecast error by model" note="2,970 test transitions (Jun–Aug 2022). Lower is better.">
          <Tabs tabs={['RMSE', 'MAE']} value={metric} onChange={setMetric} />
          <div className="h-60"><ResponsiveContainer><BarChart data={FORECAST}><XAxis dataKey="model" fontSize={11} /><YAxis domain={[0, 0.45]} fontSize={11} /><Tooltip {...chartTip} /><Bar dataKey={metric} fill="#4f46e5" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Month-wise MAE" note="Ridge beats persistence in every test month.">
          <div className={H}><ResponsiveContainer><BarChart data={MONTHWISE}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" fontSize={11} /><YAxis domain={[0.2, 0.26]} fontSize={11} /><Tooltip {...chartTip} /><Legend />
            <Bar dataKey="persistence" fill="#94a3b8" radius={[4, 4, 0, 0]} /><Bar dataKey="ridge" fill="#4f46e5" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Ridge intercept vs training mean profile" note="Intercept is close to the training mean, which is why the model behaves like mean reversion.">
          <div className={H}><ResponsiveContainer><BarChart data={RIDGE_INTERCEPT}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="cat" fontSize={10} interval={0} /><YAxis fontSize={11} /><Tooltip {...chartTip} /><Legend />
            <Bar dataKey="intercept" fill="#4f46e5" radius={[4, 4, 0, 0]} /><Bar dataKey="trainMean" name="training mean" fill="#cbd5e1" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Card>
        <Card title="Where does ridge's gain come from?" note="Reduction vs persistence, split into population-mean part and user-profile part.">
          <DataTable sortable={false} columns={[{ key: 'metric', label: 'Metric' }, { key: 'total', label: 'Ridge total' }, { key: 'byMean', label: 'Pop. mean alone' }, { key: 'byUser', label: 'Extra from user' }, { key: 'share', label: 'Mean share', fmt: (v) => `~${v}%` }]} rows={DECOMP} />
          <p className="mt-3 text-xs text-slate-500">Fitted W: diagonal 0.095 (Early Life) to 0.149 (Trauma and Stress); off-diagonals −0.020 to −0.066. Predictions span 0.057–0.514, while 45.8% of test profiles are exactly 0 or 1.</p>
        </Card></div>)}
    </Section>
  )
}
