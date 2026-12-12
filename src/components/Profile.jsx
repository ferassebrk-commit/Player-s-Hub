import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Kit, Portrait } from './Football'
import { players } from '../data/demo'
import { issue } from '../data/fantasy'
import { useDispatch, useSelector } from 'react-redux'
import { selectUser } from '../store/authSlice'
import { addPlayer, selectTeam, selectBudget, selectWarning } from '../store/fantasySlice'
import { age, countries, playerPath } from '../data/profile'
import bios from '../data/bios.json'
import { crests } from '../data/media'

export default function Profile({slug}) {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const team = useSelector(selectTeam)
  const budget = useSelector(selectBudget)
  const warning = useSelector(selectWarning)
  const navigate = useNavigate()
  const { state } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [slug])
  const player = players.find(p => playerPath(p) === '/players/' + slug)
  if (!player) return <section className="panel"><h2>Joueur introuvable</h2><Link to="/players">Voir les joueurs</Link></section>
  const bio = bios[player.id]
  const reason = issue(team, player)
  const stats = [
    ['Matchs', 18 + player.id % 9, 38],
    ['Buts', player.goals, 15],
    ['Passes décisives', player.assists, 7],
  ]
  if (!player.role) stats.push(['Arrêts', player.saves, 45])
  return <div className="profile">
    {state?.from ? <button onClick={() => navigate(-1)}>← {state.from}</button> : <Link to="/players">← Joueurs</Link>}
    <section className="profile-hero">
      <Portrait player={player}/>
      <Link className="label" to={'/clubs/'+crests[player.club]}><Kit club={player.club}/>{player.club} · 2024–25</Link>
      <h2>{bio.name}</h2>
      <p>{player.position} · {countries[bio.country] ?? bio.country}</p>
    </section>
    <div className="profile-grid">
      <section className="panel">
        <h2>Performances · Démo</h2>
        {stats.map(([label,value,max]) => <div className="metric" key={label}>
          <span>{label}</span><strong>{value}</strong>
          <progress aria-label={label} value={value} max={max}/>
        </div>)}
        <small>Statistiques simulées sur une saison.</small>
      </section>
      <section className="panel">
        <h2>Fiche du joueur</h2>
        <p>{new Date(bio.birth+'T12:00:00').toLocaleDateString('fr-FR',{dateStyle:'long'})} · {age(bio.birth)} ans</p>
        <p>Taille ≈ {bio.cm} cm · Source ESPN</p>
        <div className="round">
          <strong>Valeur Fantasy</strong><b>{player.price} M</b>
          {user && <p>Budget disponible · {budget} M</p>}
        </div>
        {user ? <button disabled={!!reason} onClick={() => dispatch(addPlayer(player.id))}>{reason || '＋ Ajouter à mon équipe'}</button>
          : <Link to="/login" state={{returnTo:playerPath(player)}}>Se connecter pour ajouter ce joueur →</Link>}
        {warning && <p role="alert">{warning}</p>}
        {user && <Link to="/fantasy">Mon équipe →</Link>}
      </section>
    </div>
  </div>
}
