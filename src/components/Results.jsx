import { Link, useSearchParams } from 'react-router-dom'
import { competitions, filtered, matches, roundName, roundsFor } from '../data/fixtures'
import './Results.css'

const dates = new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'short',year:'numeric'})
const pageSize=12

function Team({team}) {
  const badge=<><img className="kit" src={'/clubs/'+team.id+'.png'} alt=""/>{team.name}</>
  return team.linked ? <Link className="team" to={'/clubs/'+team.id}>{badge}</Link> : <div className="team">{badge}</div>
}

function Result({game}) {
  const {code,date,round,home,away,gf,ga,extra}=game
  return <article className="panel result">
    <div className="panel-heading"><h2>{competitions[code]}</h2><small>{roundName(round)}</small></div>
    <div className="match-teams">
      <Team team={home}/><strong>{gf} – {ga}</strong><Team team={away}/>
    </div>
    <div className="match-status">
      {extra && <b>{extra==='ap' ? 'Après prolongation' : 'Tirs au but · '+extra}</b>}
      <time dateTime={date}>{dates.format(new Date(date+'T12:00:00'))}</time>
    </div>
  </article>
}

export default function Results({home}) {
  const [params,setParams]=useSearchParams()
  const {league='',round='',club='',date=''}=Object.fromEntries(params)
  const rounds=roundsFor(league)
  const games=home ? filtered({round:'Finale'}) : filtered({league,round,club,date})
  const total=Math.ceil(games.length/pageSize)
  const page=Math.max(1,Math.min(total,parseInt(params.get('page'),10)||1))
  function change(field,value) {
    const next=new URLSearchParams(params)
    next.delete('page')
    if(field==='league') next.delete('round')
    if(value) next.set(field,value)
    else next.delete(field)
    setParams(next,{replace:field!=='page'})
    if(field==='page') window.scrollTo(0,0)
  }
  return <>
    {home ? <div className="demo-head"><h2>Finales européennes</h2><Link className="all-results" to="/matches">Tout voir →</Link></div> :
      <section className="panel filters">
        <label>Compétition<select value={league} onChange={e=>change('league',e.target.value)}>
          <option value="">Toutes les compétitions</option>
          {Object.entries(competitions).map(([key,name])=><option key={key} value={key}>{name}</option>)}
        </select></label>
        <label>Journée ou phase<select value={round} onChange={e=>change('round',e.target.value)}>
          <option value="">Toutes les journées</option>
          {rounds.map(r=><option key={r} value={r}>{roundName(r)}</option>)}
        </select></label>
        <label>Date<input type="date" min={matches.at(-1).date} max={matches[0].date} value={date} onChange={e=>change('date',e.target.value)}/></label>
        <label>Club<input type="search" placeholder="Nom du club" value={club} onChange={e=>change('club',e.target.value)}/></label>
      </section>}
    {!home && <div className="demo-head"><h2 aria-live="polite">{games.length} match{games.length>1?'s':''}</h2>
      <button onClick={()=>setParams({})}>Réinitialiser</button></div>}
    {!games.length && <p>Aucun match ne correspond à ces critères.</p>}
    <div className="demo-grid">{games.slice((page-1)*pageSize,page*pageSize).map(m=><Result key={m.id} game={m}/>)}</div>
    {total>1 && <nav className="pagination" aria-label="Pages de résultats">
      <button disabled={page===1} onClick={()=>change('page',page-1)}>← Précédent</button>
      <span>{page} / {total}</span>
      <button disabled={page===total} onClick={()=>change('page',page+1)}>Suivant →</button>
    </nav>}
    {!home && <small>Source OpenFootball · Serie A, journée 38 complétée avec ESPN · Hors tours préliminaires européens.</small>}
  </>
}
