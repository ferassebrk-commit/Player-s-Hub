import test from 'node:test'
import assert from 'node:assert/strict'
import { createAppStore } from '../src/store/store.js'
import { enterDemo, logout } from '../src/store/authSlice.js'
import { addPlayer, assignLeader, removePlayer } from '../src/store/fantasySlice.js'
import { dismiss } from '../src/store/notifications.js'

test('Les notifications suivent les actions acceptées et ne persistent pas', () => {
  const data = new Map()
  const storage = {
    getItem:key => data.get(key) ?? null,
    setItem:(key,value) => data.set(key,value),
    removeItem:key => data.delete(key),
  }
  const {dispatch,getState} = createAppStore(storage)
  const message = () => getState().notification?.message
  dispatch(enterDemo())
  assert.match(message(),/Bienvenue/)
  dispatch(addPlayer(0))
  assert.match(message(),/Raya rejoint/)
  dispatch(dismiss())
  dispatch(addPlayer(0))
  assert.equal(message(),undefined)
  dispatch(assignLeader({id:0,role:'captain'}))
  assert.match(message(),/capitaine/)
  assert.equal(createAppStore(storage).getState().notification,null)
  dispatch(removePlayer(0))
  assert.match(message(),/Raya quitte/)
  dispatch(logout())
  assert.match(message(),/Déconnexion/)
})
