
import FeaturedPlayer from './components/FeaturedPlayer'
import './App.css'

const todayMatches = [
  { league: 'Premier League', home: 'Man City', away: 'Arsenal', score: '2 - 1', status: 'LIVE', homeLogo: '🔵', awayLogo: '🔴' },
  { league: 'La Liga', home: 'Real Madrid', away: 'Barcelona', score: '1 - 1', status: 'LIVE', homeLogo: '⚪', awayLogo: '🔵' },
  { league: 'Bundesliga', home: 'Bayern Munich', away: 'Dortmund', score: '3 - 0', status: 'FINISHED', homeLogo: '🔴', awayLogo: '🟡' },
  { league: 'Ligue 1', home: 'PSG', away: 'Marseille', score: '0 - 0', status: 'LIVE', homeLogo: '🔵', awayLogo: '⚪' },
]

const tomorrowMatches = [
  { league: 'Premier League', home: 'Liverpool', away: 'Man United', time: '18:30', homeLogo: '🔴', awayLogo: '🔴' },
  { league: 'Serie A', home: 'Juventus', away: 'Inter', time: '20:45', homeLogo: '⚫', awayLogo: '🔵' },
  { league: 'La Liga', home: 'Atletico Madrid', away: 'Real Sociedad', time: '21:00', homeLogo: '🔴', awayLogo: '⚪' },
  { league: 'Serie A', home: 'AC Milan', away: 'Napoli', time: '19:00', homeLogo: '🔴', awayLogo: '🔵' },
]

const players = [
  { name: 'K. Mbappé', rating: '8.8', club: 'Real Madrid' },
  { name: 'E. Haaland', rating: '8.6', club: 'Man City' },
  { name: 'L. Yamal', rating: '8.4', club: 'Barcelona' },
  { name: 'M. Salah', rating: '8.2', club: 'Liverpool' },
  { name: 'V. Osimhen', rating: '8.1', club: 'Galatasaray' },
]

const leagues = ['Premier League', 'La Liga', 'Serie A', 'Bundesliga', 'Ligue 1', 'Champions League']

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">⚽</span>
        <span>Player's Hub</span>
      </div>

      <nav className="navigation">
        {['Home', 'Players', 'Competitions', 'Matches', 'Rankings'].map((item, index) => (
          <a href="#" className={index === 0 ? 'active' : ''} key={item}>
            <span>{['⌂', '♙', '♜', '⚽', '▤'][index]}</span>
            {item}
          </a>
        ))}
      </nav>

      <div className="sidebar-label">FAVORITES</div>
      {['Premier League', 'UEFA Champions League', 'Real Madrid'].map(item => (
        <a href="#" className="favorite" key={item}>★ {item}</a>
      ))}
    </aside>
  )
}

function Navbar() {
  return (
    <header className="topbar">
      <div className="mobile-brand">⚽ Player's Hub</div>
      <div className="breadcrumb">Home <span>/</span> Dashboard</div>
      <input type="text" placeholder="⌕  Search players, clubs, competitions..." />
      <div className="topbar-actions">
        <span>♧</span>
        <span>♢</span>
        <span className="avatar">FB</span>
      </div>
    </header>
  )
}

function MatchCard({ match, tomorrow = false }) {
  return (
    <div className="match-card">
      <div className="match-league">{match.league}</div>
      <div className="match-teams">
        <div className="team">
          <span className="team-logo">{match.homeLogo}</span>
          <span>{match.home}</span>
        </div>
        <strong>{tomorrow ? match.time : match.score}</strong>
        <div className="team">
          <span className="team-logo">{match.awayLogo}</span>
          <span>{match.away}</span>
        </div>
      </div>
      <div className={tomorrow ? 'match-status upcoming' : `match-status ${match.status === 'LIVE' ? 'live' : ''}`}>
        {tomorrow ? 'UPCOMING' : match.status}
      </div>
    </div>
  )
}

function MatchSection({ title, matches, tomorrow = false }) {
  return (
    <section className="panel matches-panel">
      <div className="panel-heading">
        <h2>{title}</h2>
        {!tomorrow && <span className="live-dot">● Live</span>}
      </div>
      {matches.map((match, index) => (
        <MatchCard key={index} match={match} tomorrow={tomorrow} />
      ))}
    </section>
  )
}

function PopularLeagues() {
  return (
    <section className="panel leagues-panel">
      <h2>Popular Leagues</h2>
      {leagues.map((league, index) => (
        <div className="league-item" key={league}>
          <span>{['🏴', '🇪🇸', '🇮🇹', '🇩🇪', '🇫🇷', '🏆'][index]}</span>
          {league}
        </div>
      ))}
    </section>
  )
}

function PlayerList({ title, valuable = false }) {
  return (
    <section className="panel small-panel">
      <h2>{title}</h2>
      {players.map((player, index) => (
        <div className="player-row" key={player.name}>
          <span className="player-rank">{index + 1}</span>
          <span className="player-avatar">👤</span>
          <span className="player-name">{player.name}</span>
          <strong>{valuable ? ['€180M', '€170M', '€150M', '€120M', '€100M'][index] : player.rating}</strong>
        </div>
      ))}
    </section>
  )
}

function Standings() {
  const teams = ['Liverpool', 'Man City', 'Arsenal', 'Aston Villa', 'Tottenham']
  return (
    <section className="panel small-panel">
      <h2>Premier League Standings</h2>
      {teams.map((team, index) => (
        <div className="standing-row" key={team}>
          <span>{index + 1}</span>
          <span>{team}</span>
          <strong>{[28, 25, 21, 19, 18][index]} pts</strong>
        </div>
      ))}
    </section>
  )
}

function LatestNews() {
  return (
    <section className="panel small-panel news-panel">
      <h2>Latest News</h2>
      <div className="news-item"><span>⚽</span><p>Mbappé shines again in Real Madrid's victory</p></div>
      <div className="news-item"><span>🏆</span><p>Champions League: the latest results</p></div>
      <div className="news-item"><span>🔥</span><p>Top players to watch this week</p></div>
    </section>
  )
}

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="dashboard">
          <FeaturedPlayer
            name="Kylian Mbappé"
            club="Real Madrid"
            country="France"
            goals={7}
            assists={2}
            rating={8.8}
          />

          <div className="matches-grid">
            <MatchSection title="Today's Matches" matches={todayMatches} />
            <MatchSection title="Tomorrow's Matches" matches={tomorrowMatches} tomorrow />
            <PopularLeagues />
          </div>

          <div className="bottom-grid">
            <PlayerList title="Top Players of the Week" />
            <PlayerList title="Most Valuable Players" valuable />
            <LatestNews />
            <Standings />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
