import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import tables from '../src/data/tables.json' with { type: 'json' }

for (const [code,size,champion] of [
  ['eng.1',20,'Liverpool'], ['esp.1',20,'Barcelona'], ['ita.1',20,'Napoli'],
  ['ger.1',18,'Bayern Munich'], ['fra.1',18,'Paris Saint-Germain'],
]) {
  test(code + ' · classement final 2024–25', () => {
    const rows = tables[code]
    assert.equal(rows.length,size)
    assert.equal(new Set(rows.map(r => r.id)).size,size)
    assert.equal(rows[0].name,champion)
    rows.forEach((r,i) => {
      assert.equal(r.rank,i+1)
      assert.ok(!i || rows[i-1].points >= r.points)
      assert.equal(r.played,2*(size-1))
      assert.equal(r.wins+r.draws+r.losses,r.played)
      assert.equal(r.points,3*r.wins+r.draws)
      assert.equal(readFileSync(`public/clubs/${r.id}.png`).readUInt32BE(),0x89504e47)
    })
    assert.equal(rows.reduce((sum,r) => sum+r.gf-r.ga,0),0)
    assert.equal(rows.reduce((sum,r) => sum+r.wins-r.losses,0),0)
  })
}
