export const leagues = [
  ['Premier League', 'Arsenal', 'Liverpool'],
  ['La Liga', 'Real Madrid', 'Barcelona'],
  ['Serie A', 'Inter', 'Milan'],
  ['Bundesliga', 'Bayern Munich', 'Dortmund'],
  ['Ligue 1', 'Paris SG', 'Marseille'],
  ['Champions League', 'Real Madrid', 'Arsenal'],
  ['Europa League', 'Lyon', 'Porto'],
  ['Conference League', 'Fiorentina', 'Rapid Vienne'],
]

// Jeu de données fictif pour une démonstration reproductible hors ligne.
const names = [
  ['Raya', 'Saliba', 'Rice', 'Saka'],
  ['Alisson', 'Van Dijk', 'Mac Allister', 'Salah'],
  ['Courtois', 'Rüdiger', 'Bellingham', 'Mbappé'],
  ['Ter Stegen', 'Koundé', 'Pedri', 'Yamal'],
  ['Sommer', 'Bastoni', 'Barella', 'Martínez'],
  ['Maignan', 'Tomori', 'Fofana', 'Leão'],
  ['Neuer', 'Davies', 'Musiala', 'Kane'],
  ['Kobel', 'Schlotterbeck', 'Brandt', 'Guirassy'],
  ['Donnarumma', 'Hakimi', 'Vitinha', 'Dembélé'],
  ['Rulli', 'Balerdi', 'Rongier', 'Greenwood'],
]
export const positions = ['Gardien', 'Défenseur', 'Milieu', 'Attaquant']
const clubs = leagues.slice(0, 5).flatMap(row => row.slice(1))
export const players = names.flatMap((team, i) => team.map((name, role) => ({
  id: i * 4 + role, name, club: clubs[i], position: positions[role], role,
  price: 4 + role + i % 3, goals: role ? (i * 3 + 2) % (role * 5) : 0,
  assists: role ? (i + role) % 7 : 0, saves: role ? 0 : 12 + i * 3,
})))

const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
// Journée fictive indépendante des totaux de saison.
export const demoRound = Object.fromEntries(players.map(({ id, role }) => [id, {
  played: id !== 6,
  goals: role === 3 && id % 3 !== 0 ? 1 : 0,
  assists: role === 2 && id % 4 === 2 ? 1 : 0,
  saves: role === 0 ? 5 : 0,
  clean: id < 4,
  yellow: id === 9 ? 1 : 0,
}]))
export function searchPlayers(query) {
  return players.filter(p => normalize([p.name, p.club, p.position].join(' ')).includes(normalize(query.trim())))
}
