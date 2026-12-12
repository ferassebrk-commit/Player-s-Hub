import { Link, useSearchParams } from 'react-router-dom'
import tables from '../data/tables.json'
import './LeagueTable.css'

const competitions = {
  'eng.1': 'Premier League', 'esp.1': 'La Liga', 'ita.1': 'Serie A',
  'ger.1': 'Bundesliga', 'fra.1': 'Ligue 1',
}
const columns = ['J', 'G', 'N', 'P', 'BP', 'BC', 'Diff.', 'Pts']

export default function LeagueTable() {
  const [params] = useSearchParams()
  const code = params.get('league')
  const league = Object.hasOwn(competitions, code) ? code : 'eng.1'
  const rows = tables[league]
  const champion = rows[0]
  return <section className="league-table">
    <nav aria-label="Championnat">
      {Object.entries(competitions).map(([id,name]) =>
        <Link key={id} to={'?league='+id} aria-current={id === league ? 'page' : undefined}>{name}</Link>)}
    </nav>
    <div className="winner">
      <img src={'/clubs/'+champion.id+'.png'} alt=""/>
      <div><small>Champion · {competitions[league]}</small><h2><Link to={'/clubs/'+champion.id}>{champion.name}</Link></h2></div>
      <strong>{champion.points} pts</strong>
    </div>
    <div className="demo-head">
      <span>{rows.length} clubs · {rows.reduce((s,r)=>s+r.played,0)/2} matchs · {rows.reduce((s,r)=>s+r.gf,0)} buts</span>
      <Link to={'/matches?league='+league}>Résultats →</Link>
      <Link to={'/rankings?view=players&league='+league}>Joueurs · Démo →</Link>
    </div>
    <table aria-label={competitions[league]+' 2024–2025'}>
      <thead><tr><th scope="col">#</th><th scope="col">Club</th>
        {columns.map(col => <th key={col} scope="col">{col}</th>)}
      </tr></thead>
      <tbody>{rows.map(r => {
        const diff = r.gf - r.ga
        return <tr key={r.id}>
          <td>{r.rank}</td>
          <th scope="row"><Link to={'/clubs/'+r.id}><div><img src={'/clubs/'+r.id+'.png'} alt=""/>{r.name}</div></Link></th>
          <td>{r.played}</td><td>{r.wins}</td><td>{r.draws}</td><td>{r.losses}</td>
          <td>{r.gf}</td><td>{r.ga}</td><td>{diff > 0 ? '+' : ''}{diff}</td><td>{r.points}</td>
        </tr>
      })}</tbody>
    </table>
    <footer>J = joués · G = gagnés · N = nuls · P = perdus · BP = buts pour · BC = buts contre · Diff. = différence de buts · Pts = points
      <br/>Source : <a href={'https://www.espn.com/soccer/standings/_/league/'+league+'/season/2024'}>ESPN</a> · Saison terminée, disponible hors ligne.
    </footer>
  </section>
}
