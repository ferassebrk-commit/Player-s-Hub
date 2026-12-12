import { Link, useSearchParams } from 'react-router-dom'
import { weeks, weeklyEleven } from '../data/weekly'
import { playerPath } from '../data/profile'
import { Kit, Pitch, Portrait } from './Football'
import bios from '../data/bios.json'
import './WeeklyTeam.css'

export default function WeeklyTeam() {
  const [params] = useSearchParams()
  const requested = Number(params.get('week'))
  const week = weeks[requested-1] && Number.isInteger(requested) ? requested : 1
  const events = weeks[week-1]
  const { lineup, star, total } = weeklyEleven(events)
  const stats = events[star.id]
  return <section className="weekly">
    <div className="week-head">
      <h2>Équipe de la semaine</h2>
      <nav aria-label="Journée simulée">
        {weeks.map((_,i) => <Link key={i} to={'?week='+(i+1)}
          aria-current={week===i+1?'page':undefined}>J{i+1}</Link>)}
      </nav>
    </div>
    <div className="squad">
      <Pitch scores={lineup} star={star}/>
      <div className="weekly-info">
        <article className="panel spotlight">
          <span className="label">★ JOUEUR DE LA SEMAINE</span>
          <Portrait player={star}/>
          <h2>{bios[star.id].name}</h2>
          <p><Kit club={star.club}/>{star.club} · {star.position}</p>
          <strong>{star.score} pts</strong>
          <div className="highlights">
            {star.role === 0 ? <>
              <span>{stats.saves} arrêts</span>
              {stats.clean && <span>Aucun but encaissé</span>}
            </> : <>
              <span>{stats.goals ?? 0} buts</span>
              <span>{stats.assists ?? 0} passe décisive</span>
            </>}
          </div>
          <Link to={playerPath(star)} state={{from:'Onze type'}}>Voir le profil →</Link>
        </article>
        <section className="panel">
          <h2>Journée {week} · 4-3-3</h2>
          <div className="demo-row" aria-live="polite">Total des onze joueurs <b>{total} pts</b></div>
          <p>Les meilleurs scores Fantasy par poste parmi 40 joueurs. Sélectionne un portrait pour ouvrir la fiche.</p>
          <details>
            <summary>Comment fonctionne la sélection ?</summary>
            <p>Seuls les joueurs ayant participé sont éligibles. Les points sont calculés sans bonus de capitaine. En cas d’égalité, le nom affiché départage les joueurs par ordre alphabétique.</p>
            <p>Les trois journées sont simulées. La première reprend les performances de la page Fantasy. Cette sélection ne modifie pas ton équipe.</p>
          </details>
        </section>
      </div>
    </div>
  </section>
}
