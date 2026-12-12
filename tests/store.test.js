import test from 'node:test'
import assert from 'node:assert/strict'
import { createAppStore } from '../src/store/store.js'
import {
  addPlayer, removePlayer, promotePlayer, assignLeader, loadExample,
  selectSquad, selectTeam, selectScores, selectBudget, selectBench, selectWarning,
} from '../src/store/fantasySlice.js'

function memory(value = null) {
  return {
    getItem: key => key === 'players-hub:session' ? 'demo' : value,
    setItem(key, next) {
      assert.equal(key, 'players-hub-v1')
      value = next
    },
  }
}

test('Redux restaure la sauvegarde existante et protège les limites', () => {
  const storage = memory('{"ids":[0,0,4,8,999],"captain":0,"vice":4}')
  const store = createAppStore(storage)
  assert.deepEqual(selectSquad(store.getState()), { ids:[0,4], captain:0, vice:null })
  for (const id of [8,0,99,1,2,3]) store.dispatch(addPlayer(id))
  assert.deepEqual(selectSquad(store.getState()).ids,[0,4,1,2])
  store.dispatch(removePlayer(0))
  const restored = createAppStore(storage).getState()
  assert.deepEqual(selectSquad(restored), { ids:[4,1,2], captain:null, vice:null })
})

test('Le brassard reste réservé aux titulaires et les points sont recalculés', () => {
  const store = createAppStore(memory())
  store.dispatch(loadExample())
  const initial = store.getState()
  assert.equal(selectBudget(initial),4)
  assert.equal(selectBench(initial).length,4)
  assert.equal(selectScores(initial).reduce((sum,p)=>sum+p.score,0),48)
  store.dispatch(assignLeader({ id:4, role:'captain' }))
  assert.equal(store.getState(),initial)
  store.dispatch(assignLeader({ id:10, role:'captain' }))
  assert.equal(selectSquad(store.getState()).vice,null)
  assert.equal(selectTeam(initial),selectTeam(store.getState()))
  store.dispatch(promotePlayer(14))
  assert.equal(selectSquad(store.getState()).captain,null)
  assert.ok(selectBench(store.getState()).some(p=>p.id===10))
  assert.ok(selectScores(store.getState()).some(p=>p.id===14))
})

test('Une erreur de stockage ne bloque pas la sélection et la sauvegarde reprend', () => {
  const storage = memory('{')
  const store = createAppStore(storage)
  assert.ok(selectWarning(store.getState()))
  const write = storage.setItem
  storage.setItem = () => { throw Error('quota') }
  store.dispatch(addPlayer(0))
  assert.equal(selectTeam(store.getState()).length,1)
  assert.match(selectWarning(store.getState()),/indisponible/)
  storage.setItem = write
  store.dispatch(addPlayer(1))
  assert.equal(selectWarning(store.getState()),'')
  assert.deepEqual(selectSquad(createAppStore(storage).getState()).ids,[0,1])
})
