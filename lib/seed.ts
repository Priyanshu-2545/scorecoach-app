import type {Profile,Loan} from './types'
export const stretched:Profile = {
  overdueNow:false, missedLast12:1, cardLimit:100000, cardBalance:72000,
  oldestYears:2, securedLoans:0, unsecuredAccounts:2, enquiries6m:3, reportChecked:false
}
export const healthy:Profile = {...stretched, missedLast12:0, cardBalance:10000,
  oldestYears:6, securedLoans:1, enquiries6m:0, reportChecked:true}
export const overdue:Profile = {...stretched, overdueNow:true}
export const sampleLoan:Loan = {principal:5000000,oldRate:9.5,newRate:8.5,years:20}
