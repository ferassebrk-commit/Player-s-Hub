import bios from './bios.json' with { type:'json' }
import tables from './tables.json' with { type:'json' }
import { crests } from './media.js'
import { players, positions, searchPlayers } from './demo.js'
import { countries } from './profile.js'

export const championships = {
  'eng.1':'Premier League', 'esp.1':'La Liga', 'ita.1':'Serie A',
  'ger.1':'Bundesliga', 'fra.1':'Ligue 1',
}
const membership = new Map(Object.entries(tables).flatMap(([code,rows]) =>
  rows.map(row => [row.id,code])))
const nationality = p => countries[bios[p.id].country] ?? bios[p.id].country
const sorted = values => [...new Set(values)].sort((a,b) => a.localeCompare(b,'fr'))

export const options = {
  club:sorted(players.map(p=>p.club)),
  country:sorted(players.map(nationality)),
  position:positions,
}

export function directory({q='',club,country,position,league}) {
  return searchPlayers(q).filter(p =>
    (!club || p.club===club) && (!position || p.position===position) &&
    (!country || nationality(p)===country) &&
    (!league || membership.get(crests[p.club])===league))
}
