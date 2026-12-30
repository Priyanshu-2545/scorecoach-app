import {emi,savings,valid} from '../lib/engine'
import type {Loan} from '../lib/types'
import type {Copy} from '../lib/i18n'
import {Field} from './ProfileForm'

const money=(value:number)=>'₹'+Math.round(value).toLocaleString('en-IN')
export function LoanCompare({loan,t,set}:{loan:Loan,t:Copy,set:(l:Loan)=>void}) {
  const {principal:p,oldRate:a,newRate:b,years:y}=loan
  return <section className="loan"><h2>{t.loan}</h2>
    <div className="fields">
      {(['principal','years','oldRate','newRate'] as const).map(k=>
        <Field key={k} decimal={k!=='years'} value={loan[k]} label={t[k]} change={n=>set({...loan,[k]:n})}/>)}
    </div>
    {Object.values(loan).every(valid)?<div className="row totals" aria-live="polite">
      <div>{t.before}<strong>{money(emi(p,a,y))}</strong></div>
      <div>{t.after}<strong>{money(emi(p,b,y))}</strong></div>
      <div>{t.saved}<strong>{money(savings(p,a,b,y))}</strong></div>
    </div>:<p role="alert">{t.invalid}</p>}
  </section>
}
