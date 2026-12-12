import { accountPrefix, readSquad } from '../store/authSlice.js'
import { normalizeSquad } from '../store/fantasySlice.js'
import { restore, roundScore } from './fantasy.js'
import { weeks } from './weekly.js'

// Only the demo session uses these fictional opponents. No accounts are created.
const opponents = [
  { id:'atlas', name:'Atlas FC', ids:[0,24,5,9,13,17,21,6,10,14,18,22,7,11,15], captain:7, vice:10 },
  { id:'racing', name:'Racing Casa', ids:[8,0,9,13,17,21,1,10,14,18,2,6,15,19,27], captain:10, vice:19 },
  { id:'ocean', name:'Océan XI', ids:[12,4,13,17,21,25,5,14,18,22,26,6,19,23,27], captain:19, vice:14 },
]

export function scoreCoach({id,name}, saved) {
  const { ids,captain,vice } = normalizeSquad(saved)
  const team = restore(ids)
  const scores = weeks.map(events => roundScore(team,captain,vice,events)
    .reduce((sum,p) => sum + p.score, 0))
  return { id,name,size:team.length,scores,total:scores.reduce((sum,n)=>sum+n,0) }
}

export function readOpponents(storage, user) {
  if (user.id === 'demo') return { rows:opponents.map(p => scoreCoach(p,p)), warning:false }
  const rows = []
  const seen = new Set([user.id,'demo'])
  let warning = false
  try {
    for (const key of Object.keys(storage)) {
      if (!key.startsWith(accountPrefix)) continue
      try {
        const account = JSON.parse(storage.getItem(key))
        if (!account || typeof account.id !== 'string' || !account.id ||
            typeof account.name !== 'string' || !account.name.trim()) {
          warning = true
          continue
        }
        if (seen.has(account.id)) continue
        const result = readSquad(storage,account)
        if (result.warning) { warning = true; continue }
        rows.push(scoreCoach(account,result.saved))
        seen.add(account.id)
      } catch {
        warning = true
      }
    }
  } catch {
    warning = true
  }
  return {rows,warning}
}

export function rankCoaches(rows,week = 0) {
  const sorted = rows.map(row => ({...row, points:week ? row.scores[week-1] : row.total}))
    .sort((a,b) => b.points-a.points || a.name.localeCompare(b.name,'fr') || a.id.localeCompare(b.id))
  let rank = 0
  return sorted.map((row,i) => {
    if (!i || sorted[i-1].points !== row.points) rank = i+1
    return {...row, rank}
  })
}
