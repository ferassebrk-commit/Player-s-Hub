import test from 'node:test'
import assert from 'node:assert/strict'
import { players, searchPlayers } from '../src/data/demo.js'

test('Catalogue local et recherche sans accents', () => {
  assert.equal(new Set(players.map(p => p.id)).size, 40)
  assert.equal(searchPlayers(' MBAPPE ')[0].name, 'Mbappé')
  assert.equal(searchPlayers('arsenal').length, 4)
  assert.deepEqual(searchPlayers('xyz'), [])
})

