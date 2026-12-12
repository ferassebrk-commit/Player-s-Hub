import test from 'node:test'
import assert from 'node:assert/strict'
import { weeks, weeklyEleven } from '../src/data/weekly.js'
import { points, starters } from '../src/data/fantasy.js'
import { players } from '../src/data/demo.js'

test('Chaque onze retient les meilleurs scores par poste sans bonus de capitaine', () => {
  for (const events of weeks) {
    const { lineup, star, total } = weeklyEleven(events)
    assert.equal(new Set(lineup.map(p => p.id)).size,11)
    assert.equal(star.score, Math.max(...lineup.map(p => p.score)))
    assert.equal(total, lineup.reduce((sum,p) => sum+points(p.role,events[p.id]),0))
    starters.forEach((count,role) => {
      const expected = players.filter(p => p.role===role && events[p.id].played)
        .map(p => points(role,events[p.id])).sort((a,b) => b-a).slice(0,count)
      assert.deepEqual(lineup.filter(p => p.role===role).map(p => p.score),expected)
    })
  }
})

test('Le joueur de la semaine varie et un absent ne peut pas être élu', () => {
  assert.deepEqual(weeks.map(w => weeklyEleven(w).star.name),['Raya','Salah','Bellingham'])
  const events = {...weeks[0],0:{played:false,goals:5}}
  assert.ok(!weeklyEleven(events).lineup.some(p => p.id===0))
  // Dembélé et Saliba ont six points, le nom départage les ex æquo.
  assert.equal(weeklyEleven(events).star.name,'Dembélé')
})
