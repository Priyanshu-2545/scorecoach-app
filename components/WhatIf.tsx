import {useState} from 'react'
import {simulate,score} from '../lib/engine'
import type {Profile,Scenario} from '../lib/types'
import type {Copy} from '../lib/i18n'

export function WhatIf({p,t}:{p:Profile,t:Copy}) {
  const [s,set]=useState<Scenario>({})
  return <section className="dark">
    <h2>{t.what}</h2>
    <div className="row" aria-live="polite">
      <div>{t.current}<strong>{score(p).index}</strong></div>→
      <div>{t.projected}<strong>{score(simulate(p,s)).index}</strong></div>
    </div>
    {(['card','pause','time'] as const).map(k=><label key={k} className="check">
      <input type="checkbox" role="switch" checked={!!s[k]} onChange={()=>set({...s,[k]:!s[k]})}/>
      {t[k==='pause'?'stop':k]}
    </label>)}
  </section>
}
