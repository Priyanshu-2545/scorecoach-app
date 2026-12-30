import {actions} from '../lib/engine'
import type {Profile} from '../lib/types'
import type {Copy} from '../lib/i18n'

export function Actions({p,t}:{p:Profile,t:Copy}) {
  const list=actions(p)
  return <section><h2>{t.actions}</h2>
    {list.length===0 && t.empty}
    {list.map(({id,effort,amount},i)=><article key={id}>
      <span>{i+1}</span>
      <div><b>{t[id].replace('{x}',amount?.toLocaleString('en-IN')??'')}</b>
        <small>{t[`${id}Why`]}</small><em>{t[effort]}</em>
      </div>
    </article>)}
  </section>
}
