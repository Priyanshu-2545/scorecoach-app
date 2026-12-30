import type {Profile, Scenario, Action} from './types'

export const valid = (n:number) => Number.isFinite(n) && n >= 0
const clamp = (n:number) => Math.round(Math.max(0, Math.min(100,n)))
const weights = {payment:35, utilisation:30, age:15, mix:10, enquiries:10}
export type Factor = keyof typeof weights
export const factors = Object.keys(weights) as Factor[]
export const usage = (p:Profile) => p.cardLimit > 0 ? p.cardBalance / p.cardLimit * 100 : 0

export function score(p:Profile) {
  const u = usage(p)
  const both = p.securedLoans && p.unsecuredAccounts
  const either = p.securedLoans || p.unsecuredAccounts
  const health = {
    payment: clamp(100 - 25*p.missedLast12 - (p.overdueNow ? 50 : 0)),
    utilisation: p.cardLimit <= 0 ? 60 : clamp(100 - Math.max(0,u-30)*1.4),
    age: clamp(20 + 16*p.oldestYears),
    mix: both ? 100 : either ? 60 : 30,
    enquiries: clamp(100 - 25*Math.max(0,p.enquiries6m-1))
  }
  const total = factors.reduce((sum,k)=>sum + health[k]*weights[k],0)
  return {health,index:Math.round(total/100)}
}

const cost = {Easy:1, Medium:1.5, Slow:3}
const priority = (a:Action) => a.gain/cost[a.effort]

export function actions(p:Profile) {
  const {health} = score(p)
  const lost = (k:Factor) => (100-health[k])*weights[k]/100
  const list:Action[] = []
  if (p.overdueNow) list.push({id:'clear',effort:'Medium',gain:100})
  if (p.missedLast12) list.push({id:'auto',effort:'Easy',gain:lost('payment')})
  // Integer tenths of a paise prevent ceil from adding a rupee at decimal boundaries.
  const excess = 10*Math.round(p.cardBalance*100) - 3*Math.round(p.cardLimit*100)
  if (p.cardLimit>0 && excess>0) list.push({
    id:'pay',effort:'Medium',gain:lost('utilisation'),
    amount:Math.ceil(excess/1000)
  })
  if (p.enquiries6m>1) list.push({id:'pause',effort:'Easy',gain:lost('enquiries')})
  if (p.oldestYears<3) list.push({id:'keep',effort:'Slow',gain:lost('age')})
  if (!p.reportChecked) list.push({id:'report',effort:'Easy',gain:6})
  return list.sort((a,b)=>priority(b)-priority(a)).slice(0,3)
}

export function simulate(p:Profile,s:Scenario):Profile {
  return {...p,
    cardBalance:s.card ? Math.min(p.cardBalance,p.cardLimit*0.3) : p.cardBalance,
    enquiries6m:s.pause ? 0 : p.enquiries6m,
    missedLast12:s.time ? 0 : p.missedLast12,
    overdueNow:s.time ? false : p.overdueNow
  }
}

export function emi(p:number,rate:number,years:number) {
  const n = years*12
  if (p<=0 || n<=0) return 0
  const r = rate/1200
  // Equivalent discount factor avoids cancellation at small rates.
  return r ? p*r / -Math.expm1(-n*Math.log1p(r)) : p/n
}

export function savings(p:number,oldRate:number,newRate:number,years:number) {
  return (emi(p,oldRate,years)-emi(p,newRate,years))*years*12
}
