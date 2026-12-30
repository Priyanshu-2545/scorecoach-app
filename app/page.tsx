'use client'
import {useState} from 'react'
import {ProfileForm} from '../components/ProfileForm'
import {LanguageToggle} from '../components/LanguageToggle'
import {HealthIndex} from '../components/HealthIndex'
import {Actions} from '../components/Actions'
import {WhatIf} from '../components/WhatIf'
import {LoanCompare} from '../components/LoanCompare'
import {en,hi} from '../lib/i18n'
import {stretched,sampleLoan} from '../lib/seed'
import {History} from '../components/History'
import {valid,score} from '../lib/engine'

export default function Page() {
  const [hindi,language]=useState(false)
  const t=hindi?hi:en
  const [p,set]=useState(stretched)
  const [loan,setLoan]=useState(sampleLoan)
  const [version,refresh]=useState(0)
  const ready=Object.values(p).every(v=>typeof v==='boolean'||valid(v))

  function load(sample:boolean) {
    set(sample?stretched:{overdueNow:false,missedLast12:0,cardLimit:0,cardBalance:0,
      oldestYears:0,securedLoans:0,unsecuredAccounts:0,enquiries6m:0,reportChecked:false})
    setLoan(sample?sampleLoan:{principal:0,oldRate:0,newRate:0,years:0})
    refresh(version+1)
  }

  return <div lang={hindi?'hi':'en'}>
    <aside>{t.note}</aside>
    <main>
      <header className="row">
        <b className="logo"><i aria-hidden="true">↗</i>{t.brand}</b>
        <LanguageToggle hindi={hindi} set={language}/>
      </header>
      <div className="row hero">
        <div><h1>{t.title}</h1>{t.intro}</div>
        <div className="row">
          <button onClick={()=>load(true)}>{t.sample}</button>
          <button onClick={()=>load(false)}>{t.reset}</button>
        </div>
      </div>
      <div className="grid">
        <ProfileForm key={'p'+version} p={p} t={t} set={set}/>
        {ready?<>
          <HealthIndex p={p} t={t}/>
          <div className="stack"><Actions p={p} t={t}/><WhatIf key={version} p={p} t={t}/></div>
        </>:<p role="alert">{t.invalid}</p>}
        <LoanCompare key={'l'+version} loan={loan} set={setLoan} t={t}/>
        <History t={t} index={ready?score(p).index:null} reset={()=>load(false)}/>
      </div>
    </main>
  </div>
}
