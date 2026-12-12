import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import clubs from '../data/clubs.json'
import tables from '../data/tables.json'
import bios from '../data/bios.json'
import { players } from '../data/demo'
import { playerPath } from '../data/profile'
import { Portrait } from './Football'
import { matches } from '../data/fixtures'
import './Club.css'

const leagues = {'eng.1':'Premier League','esp.1':'La Liga','ita.1':'Serie A','ger.1':'Bundesliga','fra.1':'Ligue 1'}
const roles = {G:'Gardiens',D:'Défenseurs',M:'Milieux',F:'Attaquants'}

export default function Club({id}) {
  const [role, setRole] = useState('')
  useEffect(() => { window.scrollTo(0,0) }, [])
  const club = clubs.find(c => String(c.id) === id)
  if (!club) return <section className="panel"><h2>Club introuvable</h2><Link to="/rankings">Voir les championnats →</Link></section>
  const code = Object.keys(tables).find(key => tables[key].some(c => c.id === club.id))
  const row = tables[code]?.find(c => c.id === club.id)
  const league = leagues[code] ?? (club.id === 437 ? 'Liga Portugal' : 'Bundesliga autrichienne')
  const roster = club.players.filter(p => !role || p.role === role)
  const recent = matches.filter(m=>m.home.id===club.id || m.away.id===club.id).slice(0,3)
  return <div className="club">
    <Link to={code ? '/rankings?league='+code : '/matches'}>← {code ? league : 'Matchs'}</Link>
    <section className="club-banner">
      <img src={'/clubs/'+id+'.png'} alt=""/>
      <div><span className="label">{league}</span><h2>{club.name}</h2>
        <p>{club.stadium} · {club.city}</p>
      </div>
    </section>
    <div className="demo-head"><h2>Derniers résultats</h2><Link to={'/matches?club='+encodeURIComponent(club.name)}>Tous les résultats →</Link></div>
    {recent.map(m=><div className="demo-row" key={m.id}>
      <time dateTime={m.date}>{m.date.split('-').reverse().join('/')}</time>
      <span>{m.home.name} <b>{m.gf} – {m.ga}</b> {m.away.name}</span>
      {m.extra && <small>{m.extra==='ap'?'Après prolongation':'Tirs au but '+m.extra}</small>}
    </div>)}
    {row ? <dl className="club-numbers">
      {Object.entries({'Position':row.rank+(row.rank===1?'er':'e'),Points:row.points,Matchs:row.played,
        Victoires:row.wins,Nuls:row.draws,Défaites:row.losses,'Buts marqués':row.gf,'Buts encaissés':row.ga})
        .map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl> : <p>Le classement de ce championnat n’est pas disponible dans la démo.</p>}
    <div className="demo-head">
      <h2>Effectif · {roster.length}</h2>
      <select aria-label="Poste" value={role} onChange={event=>setRole(event.target.value)}>
        <option value="">Tous les postes</option>
        {Object.entries(roles).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
    </div>
    <div className="demo-grid">
      {roster.map(p=>{
        const player = players[bios.findIndex(bio=>bio.espn===p.id)]
        const details = <><b>{p.name}</b><small>{roles[p.role].slice(0,-1)}</small></>
        return player ? <Link className="club-player" key={p.id} to={playerPath(player)} state={{from:club.name}}>
          <Portrait player={player}/><div>{details}</div><strong>→</strong>
        </Link> : <div className="club-player" key={p.id}>
          <span aria-hidden="true">{p.name.split(' ').map(word=>word[0]).slice(0,2).join('')}</span><div>{details}</div>
        </div>
      })}
    </div>
    <small>Source ESPN · Les fiches détaillées sont indiquées par une flèche. Le stade affiché est le plus utilisé à domicile en championnat.</small>
  </div>
}
