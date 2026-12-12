import { starters } from '../data/fantasy'
import { positions } from '../data/demo'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { playerPath } from '../data/profile'
import { portraits, crests } from '../data/media'

export function Portrait({player}) {
  const [failed, setFailed] = useState(false)
  if (failed) return <Kit club={player.club} shirt/>
  return <img className="portrait" src={`/portraits/${portraits[player.name]}.png`}
    alt="" onError={() => setFailed(true)}/>
}

const kits = {
  Arsenal:['#e83140','#fff','ARS'], Liverpool:['#b90b32','#ffd686','LIV'],
  'Real Madrid':['#fafaff','#5342bd','RMA'], Barcelona:['#243fa8','#d12052','BAR'],
  Inter:['#2360d0','#0b1320','INT'], Milan:['#d92739','#151720','MIL'],
  'Bayern Munich':['#d72040','#fff','BAY'], Dortmund:['#ffda23','#201f20','BVB'],
  'Paris SG':['#203975','#f32e46','PSG'], Marseille:['#fff','#19b5ec','OM'],
  Lyon:['#fff','#2458aa','OL'], Porto:['#185dd9','#fff','FCP'],
  Fiorentina:['#7137bb','#fff','FIO'], 'Rapid Vienne':['#159960','#fff','RAP'],
}

export function Kit({club, shirt=false}) {
  const [failed, setFailed] = useState(false)
  if (!shirt && !failed) return <img className="kit" src={`/clubs/${crests[club]}.png`}
    alt="" onError={() => setFailed(true)}/>
  const [base, trim, code] = kits[club]
  return <svg className="kit" viewBox="0 0 50 54" aria-hidden="true">
    {shirt ? <>
      <path d="M16 4 6 9 1 23 10 27 14 21 13 49H37L36 21 40 27 49 23 44 9 34 4Q25 12 16 4Z" fill={base} stroke="#ffffff66"/>
      <path d="M16 5Q25 18 34 5M2 21L11 25M39 25L48 21M13 46H37" stroke={trim} strokeWidth="3" fill="none"/>
      <path d="M17 16H22V20L19 22 17 20Z" fill={trim}/>
      <path d="M14 24L20 32 17 45H14ZM36 24L30 32 33 45H36Z" fill="#0002"/>
    </> : <>
      <path d="M4 8L25 2 46 8V27Q46 42 25 52Q4 42 4 27Z" fill={base} stroke="#ffffff88" strokeWidth="2"/>
      <path d="M18 6H32V44L25 49 18 44Z" fill={trim}/>
      <rect x="3" y="18" width="44" height="17" rx="4" fill="#101827"/>
      <text x="25" y="31" fill="white" fontWeight="900" fontSize="13" textAnchor="middle">{code}</text>
    </>}
  </svg>
}

export function Pitch({scores,captain,vice,pick,star}) {
  const PlayerLink = star ? Link : 'a'
  return <section className="pitch" aria-label="Formation 4-3-3">
    <svg className="lines" viewBox="0 0 500 520" preserveAspectRatio="none" aria-hidden="true">
      <path d="M10 10H490V510H10ZM10 260H490M110 10V92H390V10M184 10V40H316V10M110 510V428H390V510M184 510V480H316V510M207 92Q250 133 293 92M207 428Q250 387 293 428"/>
      <circle cx="250" cy="260" r="57"/><circle cx="250" cy="260" r="3"/>
    </svg>
    {[3,2,1,0].map(role => {
      const line = scores.filter(p => p.role === role)
      return <div className="line" key={role}>{Array.from({length:starters[role]},(_,i)=>{
        const p=line[i]
        if (!p) return pick ? <button key={'empty'+i} onClick={()=>pick(positions[role])}>＋<span>{positions[role]}</span></button> : null
        const target = star ? {to:playerPath(p),state:{from:'Onze type'}} : {href:'#player-'+p.id}
        return <PlayerLink key={p.id} {...target} className={p.id===star?.id?'weekly-star':undefined}>
          <Portrait player={p}/>
          <Kit club={p.club}/>
          {(p.id===captain || p.id===vice) && <em>{p.id===captain?'C':'V'}</em>}
          {p.id===star?.id && <em aria-label="Joueur de la semaine">★</em>}
          <span>{p.name}</span><b>{p.score} pt{p.score>1?'s':''}</b>
        </PlayerLink>
      })}</div>
    })}
  </section>
}

const icons = {
  'Onze type':'M12 2L15 8.5 22 9.5 17 14.5 18 22 12 18 6 22 7 14.5 2 9.5 9 8.5Z',
  Accueil:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
  Matchs:'M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7M8 15H10M14 15H16',
  Joueurs:'M8 12A4 4 0 1 0 8 4A4 4 0 1 0 8 12M2 21V19Q2 15 8 15T14 19V21M16 5Q22 8 16 12M17 15Q22 16 22 21',
  Classements:'M3 21V11H9V21ZM9 21V4H15V21ZM15 21V14H21V21Z',
  Fantasy:'M6 3H18V9Q18 15 12 15T6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V21M7 21H17',
}
export function Icon({name}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icons[name]}/></svg>
}
