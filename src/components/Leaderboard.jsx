import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useSearchParams } from 'react-router-dom'
import { selectUser } from '../store/authSlice'
import { selectSquad, selectWarning } from '../store/fantasySlice'
import { rankCoaches, readOpponents, scoreCoach } from '../data/leaderboard'
import { weeks } from '../data/weekly'
import { Icon } from './Football'
import './Leaderboard.css'

function loadOthers(user) {
  try {
    return readOpponents(window.localStorage,user)
  } catch {
    return { rows:[],warning:true }
  }
}

export default function Leaderboard() {
  const user = useSelector(selectUser)
  const squad = useSelector(selectSquad)
  const warning = useSelector(selectWarning)
  const [others,setOthers] = useState(() => loadOthers(user))
  const [params] = useSearchParams()
  const selected = Number(params.get('week'))
  const week = Number.isInteger(selected) && selected>0 && selected<=weeks.length ? selected : 0
  const demo = user.id === 'demo'
  useEffect(() => {
    const refresh = () => setOthers(loadOthers(user))
    window.addEventListener('storage',refresh)
    return () => window.removeEventListener('storage',refresh)
  },[user])
  const rows = rankCoaches([scoreCoach(user,squad),...others.rows],week)
  const mine = rows.find(row=>row.id===user.id)
  const labels = ['Cumul',...weeks.map((_,i)=>'J'+(i+1))]
  return <section className="board">
    <div className="board-head">
      <div><h2>{demo ? 'Ligue de démonstration' : 'Ligue locale'}</h2>
        <small>{demo ? 'Ton équipe face à trois adversaires fictifs.' : 'Comptes enregistrés dans ce navigateur.'}</small>
      </div>
      <nav aria-label="Période du classement">
        {labels.map((label,i)=><Link key={label} aria-current={i===week?'page':undefined}
          to={i ? '/leaderboard?week='+i : '/leaderboard'}>{label}</Link>)}
      </nav>
    </div>
    {others.warning && <p role="alert">Certaines sauvegardes locales sont illisibles. Le classement peut être incomplet.</p>}
    {warning && <p role="alert">{warning}</p>}
    <div className="podium" aria-label="Podium">
      {rows.slice(0,3).map(row=><div key={row.id} className="podium-place" data-rank={row.rank}>
        <div className="medal">{row.rank===1 ? <Icon name="Fantasy"/> : '#'+row.rank}</div>
        <strong>{row.name}</strong>
        <span>{row.points} pts</span>
        <div className="step">{row.rank}</div>
      </div>)}
    </div>
    <div className="my-rank" aria-live="polite">
      <span>Ta place <b>#{mine.rank} / {rows.length}</b></span>
      <span>{week ? 'Journée '+week : 'Cumul'} <b>{mine.points} pts</b></span>
      <Link to="/fantasy">{mine.size<15 ? 'Compléter mon équipe' : 'Gérer mon équipe'} →</Link>
    </div>
    {rows.length===1 && <p>Tu es le premier coach de cette ligue. Les autres comptes créés dans ce navigateur apparaîtront ici.</p>}
    <div className="board-table">
      <table aria-label="Classement des coachs">
        <thead><tr><th scope="col">#</th><th scope="col">Coach</th>
          {weeks.map((_,i)=><th key={i} scope="col" aria-sort={week===i+1?'descending':undefined}>J{i+1}</th>)}
          <th scope="col" aria-sort={!week?'descending':undefined}>Total</th>
        </tr></thead>
        <tbody>{rows.map(row=><tr key={row.id} className={row.id===user.id?'current-coach':''}>
          <td>{row.rank}</td><th scope="row">{row.name}{row.id===user.id && <em>Toi</em>}
            <small>{row.size}/15 joueurs</small></th>
          {row.scores.map((score,i)=><td key={i} className={week===i+1?'selected-score':''}>{score}</td>)}
          <td className={!week?'selected-score':''}>{row.total}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="board-note">Simulation sur trois journées avec la composition actuelle. Chaque changement recalcule les trois scores. Seuls les titulaires marquent, avec le bonus du capitaine. Les ex æquo partagent la même place.</p>
  </section>
}
