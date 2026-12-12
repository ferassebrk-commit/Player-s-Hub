import test from 'node:test'
import assert from 'node:assert/strict'
import { players } from '../src/data/demo.js'
import { age, playerPath } from '../src/data/profile.js'
import bios from '../src/data/bios.json' with {type:'json'}

test('Chaque profil possède une URL unique et la bonne biographie', () => {
  assert.equal(new Set(players.map(playerPath)).size, 40)
  assert.equal(playerPath(players[11]), '/players/mbappe')
  for (const player of players) {
    const bio = bios[player.id]
    assert.ok(bio.name.toLowerCase().includes(player.name.toLowerCase()), bio.name)
    assert.ok(bio.cm > 140 && bio.cm < 220 && bio.country && Number.isFinite(age(bio.birth)))
  }
})

test('L’âge change le jour anniversaire', () => {
  assert.equal(age('1998-12-20', new Date(2026,11,19)), 27)
  assert.equal(age('1998-12-20', new Date(2026,11,20)), 28)
})
