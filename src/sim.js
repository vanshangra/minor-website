// Schematic simulation engine. Proportions come from the paper/report; particles themselves are not real posts.
export const W = 1000, H = 440
export const CATS = [
  { n: 'Drug and Alcohol', s: 'DA', c: '#fbbf24', p: 0.145, mean: 0.142 },
  { n: 'Early Life', s: 'EL', c: '#a78bfa', p: 0.084, mean: 0.09 },
  { n: 'Personality', s: 'P', c: '#38bdf8', p: 0.427, mean: 0.42 },
  { n: 'Trauma and Stress', s: 'TS', c: '#34d399', p: 0.344, mean: 0.348 }
]
export const LANES = [110, 190, 270, 350]
export const X = { audit: 230, cohort: 450, clf: 560, end: 775 }
export const P_AUDIT_DROP = (8867 + 592) / 389387 // duplicates + "[deleted]" over raw rows
export const P_COHORT = 45285 / 379928 // cohort posts over cleaned posts
const RATE = 55 // particles per simulated second

export function createSim(rand = Math.random) {
  const s = { ps: [], counts: [0, 0, 0, 0], spawned: 0, dup: 0, filtered: 0, kept: 0, acc: 0, pulse: 0 }
  const pick = () => { let r = rand(), i = 0; while (i < 3 && r > CATS[i].p) { r -= CATS[i].p; i++ } return i }
  s.reset = () => Object.assign(s, { ps: [], counts: [0, 0, 0, 0], spawned: 0, dup: 0, filtered: 0, kept: 0, acc: 0, pulse: 0 })
  s.step = (dt, speed = 1) => {
    const d = Math.min(dt, 0.05) * speed
    s.acc += RATE * d
    while (s.acc >= 1) { s.acc -= 1; s.spawned++; s.ps.push({ x: 24, y: 105 + rand() * 250, vx: 95 + rand() * 30, a: 1, st: 'flow', cat: -1, aud: false, coh: false, col: '#cbd5e1' }) }
    for (const p of s.ps) {
      if (p.st === 'drop') { p.y += 55 * d; p.a -= 1.3 * d; continue }
      p.x += p.vx * d
      if (!p.aud && p.x >= X.audit) { p.aud = true; if (rand() < P_AUDIT_DROP) { p.st = 'drop'; p.col = '#fb7185'; s.dup++; continue } }
      if (!p.coh && p.x >= X.cohort) {
        p.coh = true
        if (rand() < P_COHORT) { p.cat = pick(); s.kept++ } else { p.st = 'drop'; p.col = '#64748b'; s.filtered++; continue }
      }
      if (p.cat >= 0 && p.x > X.clf) { p.col = CATS[p.cat].c; p.y += (LANES[p.cat] - p.y) * Math.min(1, d * 4) }
      if (p.cat >= 0 && p.x >= X.end) { s.counts[p.cat]++; s.pulse = 1; p.a = -1 }
    }
    s.ps = s.ps.filter((p) => p.a > 0)
    s.pulse = Math.max(0, s.pulse - d * 2)
  }
  return s
}
