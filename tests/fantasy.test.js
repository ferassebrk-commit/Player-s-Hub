import test from 'node:test'
import assert from 'node:assert/strict'
import { players } from '../src/data/demo.js'
import { restore, starting, cost, issue, points, roundScore } from '../src/data/fantasy.js'

test('Barème selon le poste, les arrêts et les cartons', () => {
  const stats = { played:true, goals:1, assists:1, saves:8, clean:true, yellow:1, red:1 }
  assert.deepEqual([0,1,2,3].map(role => points(role, stats)), [13,11,6,5])
})

test('Seul le onze marque et le vice remplace le capitaine absent', () => {
  const team = restore([0,4,1])
  const events = { 0:{played:true}, 4:{played:true}, 1:{played:true} }
  assert.deepEqual(roundScore(team,0,1,events).map(p => p.score), [4,2])
  assert.deepEqual(roundScore(team,null,1,events).map(p => p.score), [2,2])
  events[0].played = false
  assert.deepEqual(roundScore(team,0,1,events).map(p => p.score), [0,4])
})

test('Effectif complet, onze en 4-3-3 et quatre remplaçants', () => {
  const team = restore([0,4,1,5,9,13,17,2,6,10,14,18,11,15,19])
  assert.equal(team.length, 15)
  assert.ok(cost(team) <= 100)
  assert.deepEqual(starting(team).map(p => p.role), [0,1,1,1,1,2,2,2,3,3,3])
})
test('Limites de club, poste, budget et doublons', () => {
  assert.equal(restore([0,0,99,1,2,3]).length, 3)
  assert.equal(restore([0,4,8]).length, 2)
  assert.match(issue([{price: 99}], players[3]), /Budget/)
})
