import { lazy, Suspense } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addPlayer, removePlayer, promotePlayer, assignLeader, loadExample,
  selectSquad, selectTeam, selectScores, selectBudget, selectBench, selectWarning,
} from './store/fantasySlice'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Account from './components/Account'
import { selectUser } from './store/authSlice'
import Profile from './components/Profile'
import LeagueTable from './components/LeagueTable'
import { playerPath } from './data/profile'
import { ThemeSwitch, LoadingCards } from './components/Experience'
import WeeklyTeam from './components/WeeklyTeam'
import Leaderboard from './components/Leaderboard'
import { positions } from './data/demo'
import { directory } from './data/directory'
import { DirectoryFilters, Overview } from './components/Directory'
import { issue, limits } from './data/fantasy'
import { Icon, Kit, Pitch, Portrait } from './components/Football'
import './football.css'

const Club = lazy(() => import('./components/Club'))
const Results = lazy(() => import('./components/Results'))
const pages = ['Accueil', 'Matchs', 'Joueurs', 'Classements', 'Onze type', 'Fantasy']
const paths = ['/', '/matches', '/players', '/rankings', '/team-of-the-week', '/fantasy']

function App() {
  const navigate = useNavigate()
  const { pathname, search: queryString } = useLocation()
  const user = useSelector(selectUser)
  const accountPage = ['/login','/register','/profile'].includes(pathname)
  const { slug, clubId } = useParams()
  const leaderboard = pathname === '/leaderboard'
  const page = leaderboard ? 'Classement Fantasy' : clubId ? 'Fiche du club' : slug ? 'Joueurs' : pages[paths.indexOf(pathname)] ?? 'Accueil'
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const clubTable = page === 'Classements' && params.get('view') !== 'players'
  function search(value) {
    const next = new URLSearchParams(params)
    if (value) next.set('q',value)
    else next.delete('q')
    setParams(next, { replace: true })
  }
  const dispatch = useDispatch()
  const team = useSelector(selectTeam)
  const { captain, vice } = useSelector(selectSquad)
  const scores = useSelector(selectScores)
  const bench = useSelector(selectBench)
  const budget = useSelector(selectBudget)
  const warning = useSelector(selectWarning)
  const home = page === 'Accueil'
  const fantasy = page === 'Fantasy'
  function go(target) {
    navigate(paths[pages.indexOf(target)])
    window.scrollTo(0, 0)
  }
  const list = directory(page==='Joueurs' ? Object.fromEntries(params) : {q:query})
  const players = directory({league:params.get('league')})
  if (!user && (fantasy || leaderboard || pathname === '/profile')) {
    return <Navigate to="/login" replace state={{returnTo:pathname+queryString}}/>
  }
  return <div className="app">
    <aside className="sidebar">
      <div className="brand"><span>PH</span>Player’s Hub<ThemeSwitch/></div>
      <Link className="coach-link" aria-current={accountPage ? 'page' : undefined} to={user ? '/profile' : '/login'}>
        {user ? 'Mon profil · '+user.name : 'Se connecter'}
      </Link>
      <nav className="navigation">{pages.map(item =>
        <button key={item} aria-current={!accountPage && (page === item || (leaderboard && item === 'Fantasy')) ? 'page' : undefined} onClick={() => go(item)}><Icon name={item}/>{item}</button>
      )}</nav>
    </aside>
    <main className="main-content" key={pathname}>
      {accountPage ? <Account key={pathname}/> : <>
      <header className="demo-head"><h1>{slug ? 'Profil du joueur' : page}</h1><small>{clubId || page === 'Matchs' ? 'Saison 2024–2025' : clubTable ? 'Classement final · 2024–2025' : home ? 'Résultats 2024–2025 · Joueurs en démo' : 'Démo hors ligne · Statistiques fictives'}</small></header>
      {clubId && <Suspense fallback={<LoadingCards label="Chargement du club"/>}><Club key={clubId} id={clubId}/></Suspense>}
      {slug && <Profile slug={slug}/>}
      {page === 'Onze type' && <WeeklyTeam/>}
      {home && <section className="featured-player">
        <div className="featured-content">
          <span className="label"><Icon name="Fantasy"/> FANTASY FOOTBALL</span>
          <h2>Compose<br/>ton <i>onze.</i></h2>
          <p>15 joueurs · Formation 4-3-3 · Budget de 100 M</p>
          <button onClick={() => go('Fantasy')}>{team.length ? 'Mon équipe' : 'Créer mon équipe'} →</button>
        </div>
      </section>}
      {(home || page === 'Matchs') && <Suspense fallback={<LoadingCards label="Chargement des résultats"/>}><Results home={home}/></Suspense>}
      {page === 'Classements' && <nav className="rank-tabs" aria-label="Type de classement">
        <Link to="/rankings" aria-current={clubTable ? 'page' : undefined}>Championnats</Link>
        <Link to="/rankings?view=players" aria-current={!clubTable ? 'page' : undefined}>Joueurs · Démo</Link>
        <Link to="/leaderboard">Fantasy</Link>
      </nav>}
      {home && <Overview/>}
      {clubTable && <LeagueTable/>}
      {page === 'Classements' && !clubTable && <DirectoryFilters rankings count={players.length}/>}
      {page === 'Classements' && !clubTable && <div className="demo-grid">
        {Object.entries({ goals: 'Buteurs', assists: 'Passeurs', saves: 'Arrêts' }).map(([key, title]) =>
          <section className="panel" key={key}><h2>{title}</h2>
            {players.filter(p => p[key]).sort((a,b) => b[key] - a[key]).slice(0, 10).map((p,i) =>
              <Link className="demo-row ranking" to={playerPath(p)} state={{from:page}} key={p.id}>{i+1}. <Portrait player={p}/>{p.name} <Kit club={p.club}/><b>{p[key]}</b></Link>)}
          </section>)}
      </div>}
      {(fantasy || leaderboard) && <nav className="rank-tabs" aria-label="Fantasy">
        <Link to="/fantasy" aria-current={fantasy ? 'page' : undefined}>Mon équipe</Link>
        <Link to="/leaderboard" aria-current={leaderboard ? 'page' : undefined}>Classement Fantasy</Link>
      </nav>}
      {leaderboard && <Leaderboard/>}
      {fantasy && <section className="squad">
        <Pitch scores={scores} captain={captain} vice={vice} pick={role=>{
          search(role)
          document.getElementById('market').scrollIntoView()
        }}/>
        <div className="panel roster">
        <h2>Mon équipe · {team.length}/15 · {budget} M disponibles</h2>
        <p>{positions.map((pos,i) => pos + ' ' + team.filter(p => p.role === i).length + '/' + limits[i]).join(' · ')}</p>
        {warning && <p role="alert">{warning}</p>}
        {team.length > 0 && <div className="round" aria-live="polite">
          <strong>Journée 1 · Simulation</strong>
          <b>{scores.reduce((sum, p) => sum + p.score, 0)} pts</b>
          <p>Seuls les titulaires marquent. Le capitaine double ses points. En cas d’absence, le vice-capitaine prend le relais.</p>
          <details><summary>Barème des points</summary>
            <p>Participation +2 · Passe +3 · But +4 en attaque, +5 au milieu, +6 en défense ou au but.</p>
            <p>Sans but encaissé +4 pour les gardiens et défenseurs · 3 arrêts +1 · Jaune −1 · Rouge −3.</p>
          </details>
        </div>}
        {!team.length && <button onClick={() => dispatch(loadExample())}>Essayer une équipe complète</button>}
        {team.length > 0 && <p>4-3-3 · C = capitaine · V = vice-capitaine</p>}
        {[...scores, ...bench].map(p =>
          <div className="demo-row" id={'player-'+p.id} key={p.id}>
            <span><Link to={playerPath(p)} state={{from:page}}>{p.name}</Link> · {p.position} · {p.club}</span>
            {p.score !== undefined ? <div>
              <b>{p.doubled ? '×2 · ' : ''}{p.score} pts </b>
              <button aria-pressed={captain === p.id} onClick={() => dispatch(assignLeader({id:p.id,role:'captain'}))}>C</button>
              <button aria-pressed={vice === p.id} onClick={() => dispatch(assignLeader({id:p.id,role:'vice'}))}>V</button>
            </div> : <button onClick={() => dispatch(promotePlayer(p.id))}>Banc → Titulaire</button>}
            <button onClick={() => dispatch(removePlayer(p.id))}>Retirer</button>
        </div>)}
        </div>
      </section>}
      {!slug && (home || fantasy || page === 'Joueurs') && <>
        <div className="demo-head" id="market"><h2>{fantasy ? 'Marché des joueurs' : home ? 'Joueurs' : 'Annuaire'}</h2>
          <input type="search" aria-label="Recherche" placeholder="Joueur, club ou poste" value={query} onChange={e => search(e.target.value)} />
        </div>
        {page === 'Joueurs' && <DirectoryFilters count={list.length}/>}
        {!list.length && <p>Aucun joueur trouvé.</p>}
        <div className="demo-grid">{list.slice(0, home && !query ? 6 : list.length).map(p =>
          <article key={p.id} className="panel player">
            <Portrait player={p}/>
            <small><Kit club={p.club}/>{p.club} · {p.position}</small>
            <h3><Link to={playerPath(p)} state={{from:page}}>{p.name}</Link></h3>
            <p>{p.role ? `${p.goals} but${p.goals>1?'s':''} · ${p.assists} passe${p.assists>1?'s':''}` : p.saves + ' arrêts'}</p>
            {fantasy && <button disabled={!!issue(team,p)} onClick={() => dispatch(addPlayer(p.id))}>{issue(team,p) || 'Ajouter'} · {p.price} M</button>}
          </article>)}</div>
      </>}
      </>}
    </main>
  </div>
}
export default App
