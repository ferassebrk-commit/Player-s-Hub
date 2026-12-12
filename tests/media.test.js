import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { players } from '../src/data/demo.js'
import { portraits, crests } from '../src/data/media.js'

test('Chaque joueur et club dispose de son image PNG locale', () => {
  for (const [folder, ids] of [
    ['portraits', players.map(p => portraits[p.name])],
    ['clubs', Object.values(crests)],
  ]) {
    assert.equal(new Set(ids).size, ids.length)
    for (const id of ids) {
      const image = readFileSync(`public/${folder}/${id}.png`)
      assert.equal(image.subarray(0,8).toString('hex'), '89504e470d0a1a0a')
    }
  }
})
