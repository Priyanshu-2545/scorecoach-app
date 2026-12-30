import {test} from 'node:test'
import {strict as a} from 'node:assert'
import {decode,prepend} from '../lib/storage'
test('snapshot limit and ordering',()=>{
 let rows=decode(null)
 for(let i=0;i<8;i++) rows=prepend(rows,i)
 a.deepEqual(decode(JSON.stringify(rows)).map(x=>x.index),[7,6,5,4,3,2])
})
test('corrupt history',()=>{
 a.throws(()=>decode('{'))
 a.throws(()=>decode('[{"index":110,"date":1}]'))
})
