import { Link } from 'react-router-dom'
import { matches, competitions } from '../data/fixtures'
import { players } from '../data/demo'
import './Soutenance.css'

export default function Soutenance() {
  const steps = [
    ['/matches?league=cl&round=Finale','La finale européenne','Retrouver le match du Paris Saint-Germain contre l’Inter Milan du 31 mai 2025.'],
    ['/rankings?league=fra.1','Le championnat','Consulter le classement de Ligue 1 et ouvrir la fiche du Paris Saint-Germain.'],
    ['/players?league=fra.1&country=Maroc','Le répertoire','Combiner deux filtres pour retrouver Achraf Hakimi parmi les '+players.length+' profils.'],
    ['/fantasy','Le onze Fantasy','Composer un 4-3-3 avec un budget de 100 M puis mesurer l’effet du choix du capitaine.'],
    ['/leaderboard?week=1','Le classement Fantasy','Comparer les points de la première journée au cumul des trois simulations.'],
    ['/team-of-the-week?week=3','La sélection de la semaine','Identifier le meilleur joueur de la troisième journée et ouvrir son profil.'],
  ]
  return <main className="defense">
    <header>
      <span className="label">PROJET FRONT-END EN REACT</span>
      <h1>Player’s Hub</h1>
      <p>Comment passer du résultat d’un match à la composition de sa propre équipe Fantasy ?</p>
      <Link to="/" target="_blank" rel="noopener">Ouvrir l’application ↗</Link>
    </header>
    <section>
      <h2>Du terrain à la simulation</h2>
      <p>Les archives couvrent {matches.length.toLocaleString('fr-FR')} matchs dans {Object.keys(competitions).length} compétitions en 2024–2025. Les performances individuelles et les points Fantasy sont simulés.</p>
      <ol>{steps.map(([url,title,detail],i)=><li key={url}>
        <Link to={url} target="_blank" rel="noopener">
          <b>0{i+1}</b><div><strong>{title}</strong><p>{detail}</p></div><span aria-hidden="true">↗</span>
        </Link>
      </li>)}</ol>
    </section>
    <section>
      <h2>Que se passe-t-il quand le capitaine change ?</h2>
      <p>Le bouton C envoie une action à Redux Toolkit. Le réducteur vérifie que le joueur est titulaire. React affiche le nouveau total et le navigateur conserve la composition.</p>
      <p>Le mode démo permet de reproduire ce calcul hors ligne. Un championnat partagé entre appareils nécessiterait un serveur qui valide les équipes et conserve les scores de chaque journée.</p>
    </section>
    <footer>Résultats et effectifs 2024–2025 provenant d’OpenFootball et d’ESPN. Portraits fournis par FotMob.</footer>
  </main>
}
