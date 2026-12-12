import test from 'node:test'
import assert from 'node:assert/strict'
import { scoreCoach, readOpponents, rankCoaches } from '../src/data/leaderboard.js'
import { accountPrefix, squadKey } from '../src/store/authSlice.js'
import fantasy, { loadExample } from '../src/store/fantasySlice.js'

const me = {id:'me',name:'Coach'}
const { squad } = fantasy(undefined,loadExample())

test('Le cumul utilise chaque journée une seule fois et suit les changements de capitaine',()=>{
  const row = scoreCoach(me,squad)
  assert.equal(row.scores[0],48)
  assert.equal(row.total,row.scores[0]+row.scores[1]+row.scores[2])
  assert.deepEqual(scoreCoach(me,squad),row)
  assert.equal(scoreCoach(me,{...squad,captain:0}).scores[0],49)
  assert.equal(scoreCoach(me,null).total,0)
})

test('Les ex æquo partagent le rang, le tri varie selon la journée',()=>{
  const rows = [
    {id:'a',name:'A',scores:[3,5,2],total:10},
    {id:'b',name:'B',scores:[4,2,4],total:10},
    {id:'c',name:'C',scores:[6,0,0],total:6},
  ]
  assert.deepEqual(rankCoaches(rows).map(r=>r.rank),[1,1,3])
  assert.deepEqual(rankCoaches(rows,1).map(r=>r.id),['c','b','a'])
  assert.deepEqual(rankCoaches(rows,2).map(r=>r.id),['a','b','c'])
})

test('Le classement local exclut les secrets, les doublons et les équipes fictives',()=>{
  const other = {id:'other',name:'Atlas',email:'test@example.test',hash:'secret'}
  const storage = {
    getItem(key){return this[key] ?? null},
    [accountPrefix+'a']:JSON.stringify(me),
    [accountPrefix+'b']:JSON.stringify(other),
    [accountPrefix+'c']:JSON.stringify(other),
    [accountPrefix+'d']:'{',
    [squadKey(other)]:JSON.stringify(squad),
  }
  const {rows,warning} = readOpponents(storage,me)
  assert.ok(warning)
  assert.equal(rows.length,1)
  assert.equal(rows[0].scores[0],48)
  assert.ok(!JSON.stringify(rows).includes('secret') && !JSON.stringify(rows).includes('@'))
  const demo = readOpponents(storage,{id:'demo'})
  assert.equal(demo.rows.length,3)
  assert.ok(demo.rows.every(r=>r.size===15 && r.id!=='other'))
})
