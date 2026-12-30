import type {Profile} from '../lib/types'
import type {Copy} from '../lib/i18n'

export function Field({label,value,change,decimal=false}:{
  label:string,value:number,change:(n:number)=>void,decimal?:boolean
}) {
  return <label>{label}
    <input type="number" required min="0" max="999999999999" step={decimal?'0.01':1}
      defaultValue={Number.isFinite(value)?value:""} onChange={({target})=>change(target.validity.valid ? target.valueAsNumber : NaN)}/>
  </label>
}

export function ProfileForm({p,t,set}:{p:Profile,t:Copy,set:(p:Profile)=>void}) {
  return <section className="profile">
    <h2>{t.profile}</h2>
    <div className="fields">
      {(['cardLimit','cardBalance','missedLast12','oldestYears','securedLoans','unsecuredAccounts','enquiries6m'] as const)
        .map(k=><Field key={k} label={t[k]} value={p[k]} decimal={k==='oldestYears'||k.startsWith('card')}
          change={n=>set({...p,[k]:n})}/>)}
    </div>
    {(['overdueNow','reportChecked'] as const).map(k=><label className="check" key={k}>
      <input type="checkbox" checked={p[k]} onChange={()=>set({...p,[k]:!p[k]})}/>{t[k]}
    </label>)}
  </section>
}
