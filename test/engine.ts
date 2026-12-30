import {test} from 'node:test'
import {strict as a} from 'node:assert'
import {score, actions, simulate, emi, savings, valid} from '../lib/engine'
const p={overdueNow:false,missedLast12:1,cardLimit:100000,cardBalance:72000,oldestYears:2,securedLoans:0,unsecuredAccounts:2,enquiries6m:3,reportChecked:false}
const clean={...p,missedLast12:0,cardBalance:30000,enquiries6m:1,oldestYears:5,securedLoans:1,reportChecked:true}
test('weighted sample',()=>{
 a.deepEqual(score(p),{index:57,health:{payment:75,utilisation:41,age:52,mix:60,enquiries:50}})
 a.equal(score(clean).index,100)
 a.deepEqual(actions(clean),[])
})
test('bounds and missing limit',()=>{
 const bad={...p,cardLimit:0,missedLast12:9,enquiries6m:9,oldestYears:9,unsecuredAccounts:0}
 a.deepEqual(score(bad).health,{payment:0,utilisation:60,age:100,mix:30,enquiries:0})
 a.ok(!actions(bad).some(x=>x.id==='pay'))
 a.equal(score({...clean,cardBalance:200000}).health.utilisation,0)
})
test('priority, effort and cap',()=>{
 a.deepEqual(actions(p).map(x=>[x.id,x.effort,x.gain]),[['pay','Medium',17.7],['auto','Easy',8.75],['report','Easy',6]])
 a.equal(actions(p)[0].amount,42000)
 a.equal(actions({...p,cardBalance:30000.1})[2].id,'pause')
 a.equal(actions({...clean,cardBalance:30000.1})[0].amount,1)
 a.equal(actions({...clean,oldestYears:2})[0].effort,'Slow')
 a.deepEqual(actions({...clean,oldestYears:3}),[])
})
test('overdue first',()=>{
 const q={...p,overdueNow:true}
 a.equal(score(q).health.payment,25)
 a.equal(actions(q)[0].id,'clear')
})
test('independent scenarios',()=>{
 a.equal(score(simulate(p,{card:true})).index,75)
 a.equal(simulate({...clean,cardBalance:10},{card:true}).cardBalance,10)
 const q=simulate({...p,overdueNow:true},{time:true,pause:true})
 a.deepEqual([q.missedLast12,q.overdueNow,q.enquiries6m],[0,false,0])
 a.equal(p.cardBalance,72000)
})
test('loan and boundaries',()=>{
 a.equal(Math.round(emi(5000000,9.5,20)),46607)
 a.equal(Math.round(emi(5000000,8.5,20)),43391)
 a.ok(Math.abs(savings(5000000,9.5,8.5,20)-771695)<1)
 a.equal(emi(120,0,1),10)
 a.equal(emi(-1,1,1),0)
 a.equal(emi(1,1,0),0)
})
test('reject negative and invalid numbers',()=>{
 for(const n of [-1,NaN,Infinity]) a.equal(valid(n),false)
 a.ok(valid(0))
})

test('exact rupee difference with paise',()=>{
 a.equal(actions({...clean,cardLimit:3.8,cardBalance:2.14})[0].amount,1)
 a.deepEqual(actions({...clean,cardLimit:3.8,cardBalance:1.14}),[])
})
