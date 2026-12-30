import {score,usage,factors} from '../lib/engine'
import type {Profile} from '../lib/types'
import type {Copy} from '../lib/i18n'

export function HealthIndex({p,t}:{p:Profile,t:Copy}) {
  const {health,index}=score(p)
  const reasons={
    payment:p.overdueNow?t.late:t.missed+' · '+p.missedLast12,
    utilisation:p.cardLimit?Number(usage(p).toFixed(2))+'% '+t.used:t.none,
    age:p.oldestYears+' '+t.old,
    mix:p.securedLoans && p.unsecuredAccounts?t.both:p.securedLoans||p.unsecuredAccounts?t.one:t.neither,
    enquiries:p.enquiries6m+' '+t.recent
  }
  return <section>
    <h2>{t.health}</h2>
    <div className="ring" style={{background:'conic-gradient(var(--green) '+index+'%,var(--track) 0)'}}>
      <div aria-live="polite"><strong>{index}</strong>/100</div>
    </div>
    {factors.map(k=><div className="factor" key={k}>
      <b>{t[k]}<span>{health[k]}</span></b>
      <meter aria-label={t[k]} value={health[k]} max="100"/>
      <small>{reasons[k]}</small>
    </div>)}
  </section>
}
