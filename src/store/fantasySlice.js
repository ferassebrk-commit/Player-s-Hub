import { createSelector, createSlice } from '@reduxjs/toolkit'
import { players, demoRound } from '../data/demo.js'
import { cost, issue, restore, roundScore, starting } from '../data/fantasy.js'
import { sessionChanged } from './authSlice.js'

const byId = new Map(players.map(player => [player.id, player]))

// Keep the order: the first players at each position start in the 4-3-3.
export function normalizeSquad(saved) {
  const team = restore(saved?.ids)
  const starters = starting(team).map(p => p.id)
  const captain = starters.includes(saved?.captain) ? saved.captain : null
  const vice = starters.includes(saved?.vice) && saved.vice !== captain ? saved.vice : null
  return { ids: team.map(p => p.id), captain, vice }
}

const slice = createSlice({
  name: 'fantasy',
  initialState: { squad: normalizeSquad(), warning: '' },
  extraReducers: builder => builder.addCase(sessionChanged, (_, {payload}) => ({
    squad: normalizeSquad(payload.saved), warning: payload.warning ?? '',
  })),
  reducers: {
    addPlayer({ squad }, { payload: id }) {
      const player = byId.get(id)
      if (player && !issue(squad.ids.map(key => byId.get(key)), player)) {
        squad.ids.push(id)
      }
    },
    removePlayer(state, { payload: id }) {
      const { squad } = state
      if (squad.ids.includes(id)) {
        state.squad = normalizeSquad({ ...squad, ids: squad.ids.filter(key => key !== id) })
      }
    },
    promotePlayer(state, { payload: id }) {
      const { squad } = state
      if (!squad.ids.includes(id) || starting(restore(squad.ids)).includes(byId.get(id))) return
      state.squad = normalizeSquad({ ...squad, ids: [id, ...squad.ids.filter(key => key !== id)] })
    },
    assignLeader({ squad }, { payload: { id, role } }) {
      if (role !== 'captain' && role !== 'vice') return
      if (!starting(restore(squad.ids)).includes(byId.get(id))) return
      const other = role === 'captain' ? 'vice' : 'captain'
      if (squad[other] === id) squad[other] = null
      squad[role] = id
    },
    loadExample(state) {
      if (state.squad.ids.length) return
      state.squad = normalizeSquad({
        ids: [0,4,1,5,9,13,17,2,6,10,14,18,11,15,19], captain: 11, vice: 10,
      })
    },
    storageWarning(state, action) {
      state.warning = action.payload
    },
  },
})

export const { addPlayer, removePlayer, promotePlayer, assignLeader, loadExample, storageWarning } = slice.actions
export default slice.reducer

export const selectSquad = state => state.fantasy.squad
export const selectWarning = state => state.fantasy.warning
export const selectTeam = createSelector([state => selectSquad(state).ids], ids => ids.map(id => byId.get(id)))
export const selectBudget = createSelector([selectTeam], team => 100 - cost(team))
export const selectBench = createSelector([selectTeam], team => {
  const eleven = starting(team)
  return team.filter(p => !eleven.includes(p))
})
export const selectScores = createSelector([selectTeam, selectSquad], (team, { captain, vice }) =>
  roundScore(team, captain, vice, demoRound)
)
