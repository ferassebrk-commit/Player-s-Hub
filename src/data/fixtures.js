import results from './results.json' with { type:'json' }
import european from './europe.json' with { type:'json' }
import tables from './tables.json' with { type:'json' }

export const competitions = {
  'eng.1':'Premier League','esp.1':'La Liga','ita.1':'Serie A','ger.1':'Bundesliga',
  'fra.1':'Ligue 1', cl:'Champions League', el:'Europa League', conf:'Conference League',
}
const names = Object.fromEntries(Object.values(tables).flat().map(c=>[c.id,c.name]))
names[437]='FC Porto'
names[519]='Rapid Vienna'
const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
function team(key) {
  const id = european[key] ?? key
  return {id, name:names[id] ?? key, linked:!!names[id]}
}
export const matches = results.map(([code,date,round,h,a,gf,ga,extra],id) => {
  const home=team(h), away=team(a)
  return {id,code,date,round:String(round),home,away,gf,ga,extra,
    search:normalize(home.name+' '+away.name)}
})
export const roundName = value => Number(value) ? 'Journée '+value : value
const phases = ['Barrages','Huitièmes','Quarts','Demi-finales','Finale']
export function roundsFor(league) {
  const order = r => Number(r) || 100 + phases.indexOf(r)
  return [...new Set(filtered({league}).map(m=>m.round))].sort((a,b)=>order(a)-order(b))
}
export function filtered({league,date,round,club}) {
  const key=normalize(club?.trim() ?? '')
  return matches.filter(m=>(!league || m.code===league) && (!date || m.date===date)
    && (!round || m.round===round) && (!key || m.search.includes(key)))
}
