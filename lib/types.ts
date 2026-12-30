export interface Profile {
  overdueNow: boolean
  missedLast12: number
  cardLimit: number
  cardBalance: number
  oldestYears: number
  securedLoans: number
  unsecuredAccounts: number
  enquiries6m: number
  reportChecked: boolean
}
export type Scenario = Partial<Record<'card'|'pause'|'time',boolean>>
export type Loan = {principal:number, oldRate:number, newRate:number, years:number}
export type Action = {
  id:'clear'|'auto'|'pay'|'pause'|'keep'|'report'
  gain:number
  effort:'Easy'|'Medium'|'Slow'
  amount?:number
}
