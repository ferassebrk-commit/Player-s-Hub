
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import FeaturedPlayer from './components/FeaturedPlayer'
import MatchSection from './components/MatchSection'
import PopularLeagues from './components/PopularLeagues'
import PlayerList from './components/PlayerList'
import Standings from './components/Standings'
import LatestNews from './components/LatestNews'
import './App.css'

// Today's matches
const todayMatches = [
  {
    league: 'Premier League',
    home: 'Man City',
    away: 'Arsenal',
    score: '2 - 1',
    status: 'LIVE',
    homeLogo: '🔵',
    awayLogo: '🔴',
  },
  {
    league: 'La Liga',
    home: 'Real Madrid',
    away: 'Barcelona',
    score: '1 - 1',
    status: 'LIVE',
    homeLogo: '⚪',
    awayLogo: '🔵',
  },
  {
    league: 'Bundesliga',
    home: 'Bayern Munich',
    away: 'Dortmund',
    score: '3 - 0',
    status: 'FINISHED',
    homeLogo: '🔴',
    awayLogo: '🟡',
  },
  {
    league: 'Ligue 1',
    home: 'PSG',
    away: 'Marseille',
    score: '0 - 0',
    status: 'LIVE',
    homeLogo: '🔵',
    awayLogo: '⚪',
  },
]

// Tomorrow's matches
const tomorrowMatches = [
  {
    league: 'Premier League',
    home: 'Liverpool',
    away: 'Man United',
    time: '18:30',
    homeLogo: '🔴',
    awayLogo: '🔴',
  },
  {
    league: 'Serie A',
    home: 'Juventus',
    away: 'Inter',
    time: '20:45',
    homeLogo: '⚫',
    awayLogo: '🔵',
  },
  {
    league: 'La Liga',
    home: 'Atletico Madrid',
    away: 'Real Sociedad',
    time: '21:00',
    homeLogo: '🔴',
    awayLogo: '⚪',
  },
  {
    league: 'Serie A',
    home: 'AC Milan',
    away: 'Napoli',
    time: '19:00',
    homeLogo: '🔴',
    awayLogo: '🔵',
  },
]

// Players data
const players = [
  { name: 'K. Mbappé', rating: '8.8', club: 'Real Madrid' },
  { name: 'E. Haaland', rating: '8.6', club: 'Man City' },
  { name: 'L. Yamal', rating: '8.4', club: 'Barcelona' },
  { name: 'M. Salah', rating: '8.2', club: 'Liverpool' },
  { name: 'V. Osimhen', rating: '8.1', club: 'Galatasaray' },
]


// Main App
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

          {/* Matches Section */}
          <div className="matches-grid">
            <MatchSection
              title="Today's Matches"
              matches={todayMatches}
            />

            <MatchSection
              title="Tomorrow's Matches"
              matches={tomorrowMatches}
              tomorrow
            />

            <PopularLeagues />
          </div>

          {/* Players and News Section */}
          <div className="bottom-grid">
            <PlayerList
              title="Top Players of the Week"
              players={players}
            />

            <PlayerList
              title="Most Valuable Players"
              players={players}
              valuable
            />

            
            <LatestNews />

            <Standings />
          </div>

        </div>
      </main>
    </div>
  )
}

export default App
