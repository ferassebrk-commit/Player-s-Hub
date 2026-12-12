import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { filtered, matches, roundsFor } from '../src/data/fixtures.js'
import tables from '../src/data/tables.json' with {type:'json'}

test('Les scores reconstituent les cinq classements',()=>{
  for(const [league,clubs] of Object.entries(tables)){
    const games=filtered({league})
    for(const c of clubs){
      const played=games.filter(m=>[m.home.id,m.away.id].includes(c.id))
      assert.equal(played.length,c.played)
      assert.equal(new Set(played.map(m=>m.round)).size,c.played)
      const scores=played.map(m=>m.home.id===c.id?[m.gf,m.ga]:[m.ga,m.gf])
      assert.equal(scores.filter(([x,y])=>x>y).length,c.wins,c.name)
      assert.equal(scores.filter(([x,y])=>x===y).length,c.draws,c.name)
      assert.equal(scores.reduce((n,[x])=>n+x,0),c.gf,c.name)
      assert.equal(scores.reduce((n,[,y])=>n+y,0),c.ga,c.name)
    }
  }
})
test('Huit compétitions, écussons locaux et pas de doublons',()=>{
  assert.equal(matches.length,2283)
  assert.equal(new Set(matches.map(m=>[m.code,m.date,m.home.id,m.away.id].join('/'))).size,matches.length)
  for(const id of new Set(matches.flatMap(m=>[m.home.id,m.away.id]))) assert.ok(existsSync('public/clubs/'+id+'.png'),String(id))
  for(const league of ['cl','el','conf']){
    assert.equal(filtered({league}).length,league==='conf'?153:189)
    for(let i=1;i<=(league==='conf'?6:8);i++){
      const games=filtered({league,round:String(i)})
      assert.equal(new Set(games.flatMap(m=>[m.home.id,m.away.id])).size,36)
    }
  }
})
test('Les filtres se combinent et distinguent la finale des autres tours',()=>{
  assert.deepEqual(roundsFor('').slice(0,38),Array.from({length:38},(_,i)=>String(i+1)))
  assert.equal(roundsFor('conf')[6],'Barrages')
  const [final]=filtered({league:'cl',round:'Finale',date:'2025-05-31',club:'Paris'})
  assert.deepEqual([final.gf,final.ga],[5,0])
  assert.equal(filtered({round:'Finale'}).length,3)
  assert.equal(filtered({league:'eng.1',round:'38',club:'Liverpool'}).length,1)
})
