import { createSlice } from '@reduxjs/toolkit'

const sessionKey = 'players-hub:session'
export const accountPrefix = 'players-hub:account:'
const accountKey = email => accountPrefix + email
export const squadKey = user => user.id === 'demo' ? 'players-hub-v1' : 'players-hub:squad:' + user.id
const demo = { id:'demo', name:'Coach démo', email:'' }

const slice = createSlice({
  name:'auth',
  initialState:{ user:null },
  reducers:{
    sessionChanged(state, action) { state.user = action.payload.user },
    renamed(state, action) { state.user.name = action.payload },
  },
})
export default slice.reducer
export const { sessionChanged, renamed } = slice.actions
export const selectUser = state => state.auth.user

function publicUser({id,name,email}) {
  return {id,name,email}
}

export function readSession(storage) {
  const email = storage.getItem(sessionKey)
  if (!email) return null
  if (email === 'demo') return demo
  const account = JSON.parse(storage.getItem(accountKey(email)))
  return account?.email === email && account.id && account.name ? publicUser(account) : null
}

export function readSquad(storage, user) {
  if (!user) return {}
  try {
    return { saved: JSON.parse(storage.getItem(squadKey(user))) }
  } catch {
    return { warning:'Impossible de lire la sauvegarde locale.' }
  }
}

// Local demo only. Keep passwords out of Redux actions, state and storage.
async function derive(password,salt) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name:'PBKDF2',salt:encoder.encode(salt),iterations:600000,hash:'SHA-256',
  },key,256)
  return btoa(String.fromCharCode(...new Uint8Array(bits)))
}

function openSession(storage,dispatch,user) {
  storage.setItem(sessionKey,user.email || 'demo')
  dispatch(sessionChanged({user,...readSquad(storage,user)}))
}

export const enterDemo = () => (dispatch,_,storage) => openSession(storage,dispatch,demo)

export const authenticate = ({register,email,password,name}) => async (dispatch,_,storage) => {
  email = email.trim().toLowerCase()
  const key = accountKey(email)
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Adresse e-mail invalide.'
  let account = JSON.parse(storage.getItem(key))
  if (register) {
    name = name.trim()
    if (name.length < 2 || name.length > 30) return 'Choisis un pseudo de 2 à 30 caractères.'
    if (password.length < 8) return 'Utilise au moins 8 caractères.'
    const id = crypto.randomUUID()
    const hash = await derive(password,id)
    if (storage.getItem(key)) return 'Cette adresse est déjà utilisée sur cet appareil.'
    account = { id,name,email,hash }
    storage.setItem(key,JSON.stringify(account))
  } else if (!account || await derive(password,account.id) !== account.hash) {
    return 'Adresse ou mot de passe incorrect.'
  }
  openSession(storage,dispatch,publicUser(account))
}

export const renameCoach = value => (dispatch,getState,storage) => {
  const user = selectUser(getState())
  const name = value.trim()
  if (!user?.email || name.length < 2 || name.length > 30) return 'Pseudo invalide.'
  const key = accountKey(user.email)
  const account = JSON.parse(storage.getItem(key))
  if (account?.id !== user.id) return 'Compte introuvable.'
  storage.setItem(key,JSON.stringify({...account,name}))
  dispatch(renamed(name))
}

export const logout = () => (dispatch,_,storage) => {
  storage.removeItem(sessionKey)
  dispatch(sessionChanged({user:null}))
}
