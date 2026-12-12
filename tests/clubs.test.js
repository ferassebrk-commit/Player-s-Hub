import test from 'node:test'
import assert from 'node:assert/strict'
import clubs from '../src/data/clubs.json' with {type:'json'}
import tables from '../src/data/tables.json' with {type:'json'}
import bios from '../src/data/bios.json' with {type:'json'}
import { crests } from '../src/data/media.js'
import { players } from '../src/data/demo.js'

test('Les 98 clubs ont un stade et un effectif filtrable',()=>{
  const ids = new Set([...Object.values(tables).flat().map(c=>c.id), ...Object.values(crests)])
  assert.equal(ids.size,98)
  assert.deepEqual(new Set(clubs.map(c=>c.id)),ids)
  for(const c of clubs){
    assert.ok(c.name && c.stadium && c.city && c.players.length)
    assert.ok(c.players.every(p=>p.name && ['G','D','M','F'].includes(p.role)))
    assert.equal(new Set(c.players.map(p=>p.id)).size,c.players.length)
  }
})

test('Les 40 profils sont reliés à leur club par identifiant ESPN',()=>{
  for(const p of players){
    const club = clubs.find(c=>c.id===crests[p.club])
    assert.ok(club.players.some(x=>x.id===bios[p.id].espn),p.name)
  }
})
