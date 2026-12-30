import {test} from 'node:test'
import {strict as a} from 'node:assert'
import {en,hi} from '../lib/i18n'
import {healthy,stretched,overdue} from '../lib/seed'
import {score} from '../lib/engine'
test('same translation keys',()=>a.deepEqual(Object.keys(en).sort(),Object.keys(hi).sort()))
test('seed indices',()=>a.deepEqual([healthy,stretched,overdue].map(p=>score(p).index),[100,57,40]))
