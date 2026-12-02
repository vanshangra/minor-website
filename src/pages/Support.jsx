import { useState } from 'react'
import { Section, Card, Tabs } from '../components/ui.jsx'

const TOPICS = {
  'Drug and Alcohol': {
    color: '#f59e0b',
    about: 'Posts in this theme are about alcohol or drug use, cravings, or trying to cut down or stop.',
    help: ['Notice what triggers use (people, places, feelings, times of day) and plan around them.', 'Tell someone you trust, and consider joining a peer-support group.', 'Keep alcohol and other substances out of easy reach while you are trying to change.', 'Ask a doctor before stopping heavy or long-term use of alcohol or some other substances. Stopping suddenly can cause medically dangerous withdrawal.'],
    see: 'Use feels out of control, you use to cope with distress, you have withdrawal symptoms, or it is harming health, work or relationships. A doctor or a de-addiction service can help; Tele-MANAS can refer you.'
  },
  'Early Life': {
    color: '#8b5cf6',
    about: 'Posts in this theme connect present difficulties to childhood or family experiences.',
    help: ['Past experiences can shape current reactions; this is common and not a personal failing.', 'You do not have to revisit painful memories alone or all at once. A trauma-informed therapist can help you go at a safe pace.', 'Build steady routines, sleep and relationships that feel safe now.', 'Journalling or talking to someone you trust can help, as long as it stays manageable.'],
    see: 'Intrusive memories, nightmares, flashbacks, feeling numb or on edge, or if an unsafe situation is ongoing.'
  },
  Personality: {
    color: '#0ea5e9',
    about: 'Posts in this theme describe recurring patterns in feelings, relationships or self-image. The research treats this as a text theme, not a personality disorder.',
    help: ['Notice patterns (what happens before a strong reaction, how it feels, what you do next) without harsh self-judgement.', 'Skills-based therapy approaches exist for emotion and relationship difficulties; a qualified professional can advise what fits.', 'Regular sleep, meals and movement make strong emotions easier to manage.', 'Try to say what you need clearly to people you trust. Avoid labelling yourself from internet checklists.'],
    see: 'The patterns keep causing distress, damage relationships or work, or you have urges to harm yourself (then use the urgent-help box above right away).'
  },
  'Trauma and Stress': {
    color: '#10b981',
    about: 'In the labelled data this theme covers loneliness, relationship problems, financial and work stress, and domestic violence.',
    help: ['Break big problems into small next steps, and do one today.', 'Reach out: one conversation with a friend, family member or helpline counts.', 'Protect basics: sleep, regular meals, daylight and some movement.', 'Slow breathing (long out-breath) can calm the body for a few minutes. Limit doom-scrolling late at night.', 'If you are not safe at home, contact emergency services (112 in India) or a trusted person.'],
    see: 'Low mood, panic, poor sleep or inability to function lasting more than a couple of weeks, or reactions to a traumatic event that are not easing.'
  }
}

export default function Support() {
  const [t, setT] = useState('Drug and Alcohol')
  const d = TOPICS[t]
  return (
    <>
      <Section kicker="Wellbeing support" title="Understanding the four themes, and where to get help">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          <b>Please read.</b> This page is general wellbeing information written for this website. It is <b>not</b> from the research paper, <b>not</b> medical advice, and <b>not</b> a diagnosis. The research project does not diagnose anyone: its four categories describe the themes of public posts. This text has not been reviewed by a clinician. A qualified doctor or mental-health professional should assess any personal concern.
        </div>
        <div className="mt-4 rounded-2xl border-2 border-rose-300 bg-white p-5">
          <h3 className="mb-2 text-lg font-bold text-rose-700">Need urgent help?</h3>
          <p className="mb-3 text-sm text-slate-700">If you or someone else is in immediate danger, or you are thinking about harming yourself, get help now. You do not have to be sure it is "bad enough".</p>
          <ul className="space-y-1 text-sm text-slate-800">
            <li><b>Emergency (India):</b> <a className="font-semibold text-brand-600" href="tel:112">112</a></li>
            <li><b>Tele-MANAS</b> (free, 24×7, many languages): <a className="font-semibold text-brand-600" href="tel:14416">14416</a> or <a className="font-semibold text-brand-600" href="tel:18008914416">1800-891-4416</a></li>
            <li><b>KIRAN</b> (toll-free): <a className="font-semibold text-brand-600" href="tel:18005990019">1800-599-0019</a> <span className="text-xs text-slate-500">(reportedly merged with Tele-MANAS in 2024, so use 14416 if it does not connect)</span></li>
            <li><b>Outside India:</b> find a local line at <a className="font-semibold text-brand-600" href="https://findahelpline.com" target="_blank" rel="noreferrer">findahelpline.com</a></li>
          </ul>
          <p className="mt-3 text-xs text-slate-500">Numbers checked against Indian government sources in November 2026; please verify before relying on them.</p>
        </div>
      </Section>

      <Section title="The four themes">
        <Tabs tabs={Object.keys(TOPICS)} value={t} onChange={setT} />
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="What this theme means here"><div className="mb-2 h-1 w-12 rounded" style={{ background: d.color }} /><p className="text-sm text-slate-700">{d.about}</p>
            <p className="mt-3 text-xs text-slate-500">Having a post fall in this theme says nothing about whether someone has any condition.</p></Card>
          <Card title="General things that may help"><ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">{d.help.map((h) => <li key={h}>{h}</li>)}</ul></Card>
          <Card title="When to see a professional" className="md:col-span-2"><p className="text-sm text-slate-700">{d.see}</p></Card>
        </div>
      </Section>

      <Section title="Supporting someone else">
        <Card><ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          <li>Listen without judging or rushing to fix things.</li>
          <li>Ask directly how they are, and take what they say seriously.</li>
          <li>Encourage them to see a doctor or call a helpline, and offer to help with the first step.</li>
          <li>If someone may be in immediate danger, call emergency services.</li>
        </ul></Card>
      </Section>
    </>
  )
}
