import { createSlice } from '@reduxjs/toolkit'
import { players } from '../data/demo.js'
import { sessionChanged, renamed } from './authSlice.js'
import {
  addPlayer, removePlayer, assignLeader, promotePlayer, loadExample,
} from './fantasySlice.js'

const slice = createSlice({
  name:'notification',
  initialState:null,
  reducers:{
    notify: (_,action) => ({ message:action.payload }),
    dismiss: () => null,
  },
})
export default slice.reducer
export const { notify, dismiss } = slice.actions

function describe(action) {
  if (sessionChanged.match(action)) {
    const user = action.payload.user
    return user ? 'Bienvenue, '+user.name+' !' : 'Déconnexion réussie.'
  }
  if (renamed.match(action)) return 'Profil enregistré.'
  if (loadExample.match(action)) return 'Équipe de démonstration chargée.'
  const id = assignLeader.match(action) ? action.payload.id : action.payload
  const player = players.find(p => p.id === id)
  if (!player) return
  if (addPlayer.match(action)) return player.name+' rejoint ton équipe.'
  if (removePlayer.match(action)) return player.name+' quitte ton équipe.'
  if (promotePlayer.match(action)) return player.name+' passe titulaire.'
  if (assignLeader.match(action)) return player.name+' devient '+(action.payload.role === 'captain' ? 'capitaine.' : 'vice-capitaine.')
}

export const feedback = store => next => action => {
  const before = store.getState()
  const result = next(action)
  const after = store.getState()
  if (before.auth !== after.auth || before.fantasy.squad !== after.fantasy.squad) {
    const message = describe(action)
    if (message) store.dispatch(notify(message))
  }
  return result
}
