import { players } from './demo.js'

export function points(role, stats) {
  const { played, goals = 0, assists = 0, clean = false, saves = 0, yellow = 0, red = 0 } = stats
  if (!played) return 0
  return 2 + goals * [6, 6, 5, 4][role] + assists * 3
    + (clean && role < 2 ? 4 : 0) + (role === 0 ? Math.floor(saves / 3) : 0)
    - yellow - red * 3
}

export function roundScore(team, captain, vice, events) {
  const lineup = starting(team)
  const leader = lineup.some(p => p.id === captain) && !events[captain]?.played ? vice : captain
  return lineup.map(p => {
    const stats = events[p.id] ?? {}
    const doubled = p.id === leader && !!stats.played
    return { ...p, doubled, score: points(p.role, stats) * (doubled ? 2 : 1) }
  })
}

export const limits = [2, 5, 5, 3]
export const starters = [1, 4, 3, 3]
export const cost = team => team.reduce((sum, p) => sum + p.price, 0)
export function issue(team, player) {
  if (team.includes(player)) return 'Déjà sélectionné'
  if (team.filter(p => p.role === player.role).length >= limits[player.role]) return 'Poste complet'
  if (team.filter(p => p.club === player.club).length >= 3) return 'Maximum de trois joueurs par club'
  if (cost(team) + player.price > 100) return 'Budget insuffisant'
  return ''
}
export function restore(ids) {
  const team = []
  if (Array.isArray(ids)) for (const id of ids) {
    const p = players.find(item => item.id === id)
    if (p && !issue(team, p)) team.push(p)
  }
  return team
}
export function starting(team) {
  return starters.flatMap((n, role) => team.filter(p => p.role === role).slice(0, n))
}
