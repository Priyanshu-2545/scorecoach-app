import {useEffect,useState} from 'react'
import {decode,key,prepend,type Snapshot} from '../lib/storage'
import {hi,type Copy} from '../lib/i18n'

export function History({t,index,reset}:{t:Copy,index:number|null,reset:()=>void}) {
  const [rows,set]=useState<Snapshot[]>([])
  const [message,status]=useState<'deleted'|'error'|null>(null)
  useEffect(()=>{
    try {set(decode(localStorage.getItem(key)))}
    catch {status('error')}
  },[])

  function save() {
    if (index===null) return
    try {
      const next=prepend(decode(localStorage.getItem(key)),index)
      localStorage.setItem(key,JSON.stringify(next))
      set(next)
      status(null)
    } catch {status('error')}
  }

  function erase() {
    try {
      localStorage.removeItem(key)
      set([])
      status('deleted')
    } catch {status('error')}
    reset()
  }

  return <section className="history">
    <h2>{t.history}</h2>
    <div aria-live="polite">
      {message && <p>{t[message]}</p>}
      {!rows.length && !message && <p>{t.blank}</p>}
      {rows.map(({index,date},i)=><div className="row" key={i}>
        {new Date(date).toLocaleString(t===hi?'hi-IN':'en-IN')}<b>{index}/100</b>
      </div>)}
    </div>
    <div className="row">
      <button className="primary" disabled={index===null} onClick={save}>{t.save}</button>
      <button onClick={erase}>{t.delete}</button>
    </div>
  </section>
}
