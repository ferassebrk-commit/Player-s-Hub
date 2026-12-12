import test from 'node:test'
import assert from 'node:assert/strict'
import { createAppStore } from '../src/store/store.js'
import { authenticate, enterDemo, logout, renameCoach, selectUser } from '../src/store/authSlice.js'
import { addPlayer, selectSquad } from '../src/store/fantasySlice.js'

test('Comptes locaux, restauration de session et isolation des équipes', async () => {
  const data = new Map([['players-hub-v1','{"ids":[0,1]}']])
  const storage = {
    getItem:key=>data.get(key) ?? null,
    setItem:(key,value)=>data.set(key,value),
    removeItem:key=>data.delete(key),
  }
  const {dispatch,getState} = createAppStore(storage)
  const ids = () => selectSquad(getState()).ids
  assert.equal(selectUser(getState()),null)
  assert.deepEqual(ids(),[])
  dispatch(enterDemo())
  assert.deepEqual(ids(),[0,1])
  dispatch(logout())
  const a = {register:true,name:'Coach',email:'A@example.test',password:'test-only-123'}
  assert.ok(await dispatch(authenticate({...a,password:'short'})))
  assert.equal(await dispatch(authenticate(a)),undefined)
  assert.deepEqual(ids(),[])
  dispatch(addPlayer(9))
  dispatch(renameCoach('Atlas'))
  const restored = createAppStore(storage).getState()
  assert.equal(selectUser(restored).name,'Atlas')
  assert.deepEqual(selectSquad(restored).ids,[9])
  assert.ok(!JSON.stringify([...data]).includes(a.password))
  assert.ok(!JSON.stringify(restored).includes('hash'))
  dispatch(logout())
  assert.equal(selectUser(createAppStore(storage).getState()),null)
  assert.deepEqual(ids(),[])
  assert.ok(await dispatch(authenticate({...a,email:'a@example.test'})))
  assert.ok(await dispatch(authenticate({...a,register:false,password:'wrong'})))
  assert.equal(selectUser(getState()),null)
  await dispatch(authenticate({...a,email:'b@example.test'}))
  assert.deepEqual(ids(),[])
  dispatch(addPlayer(7))
  dispatch(logout())
  await dispatch(authenticate({...a,register:false}))
  assert.deepEqual(ids(),[9])
  dispatch(logout())
  dispatch(enterDemo())
  assert.deepEqual(ids(),[0,1])
})
