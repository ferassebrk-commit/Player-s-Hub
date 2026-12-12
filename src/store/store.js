import { configureStore } from '@reduxjs/toolkit'
import notification, { feedback } from './notifications.js'
import fantasy, { normalizeSquad, selectSquad, storageWarning } from './fantasySlice.js'

import auth, { readSession, readSquad, selectUser, squadKey } from './authSlice.js'

export function createAppStore(storage) {
  let user = null
  try {
    user = readSession(storage)
  } catch {
    // A missing or invalid local session opens the public site.
  }
  const {saved, warning = ''} = readSquad(storage,user)
  const store = configureStore({
    reducer: { fantasy, auth, notification },
    middleware: getDefault => getDefault({thunk:{extraArgument:storage}}).concat(feedback),
    preloadedState: { auth:{user}, fantasy: { squad: normalizeSquad(saved), warning } },
  })

  // Persist only a changed squad, never a warning or a rejected action.
  let previous = selectSquad(store.getState())
  let owner = user?.id
  store.subscribe(() => {
    const state = store.getState()
    const squad = selectSquad(state)
    const current = selectUser(state)
    if (owner !== current?.id) {
      owner = current?.id
      previous = squad
      return
    }
    if (!current) return
    if (previous === squad) return
    previous = squad
    let message = ''
    try {
      storage.setItem(squadKey(current), JSON.stringify(squad))
    } catch {
      message = 'Sauvegarde locale indisponible.'
    }
    if (state.fantasy.warning !== message) store.dispatch(storageWarning(message))
  })
  return store
}
