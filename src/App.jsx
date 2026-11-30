import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import FeaturedPlayer from './components/FeaturedPlayer'
import MatchSection from './components/MatchSection'
import PlayerList from './components/PlayerList'
import Standings from './components/Standings'
import LatestNews from './components/LatestNews'
import PlayersTable from './components/PlayersTable'
import CurrentSquad from './components/CurrentSquad'
import './App.css'
import { useState, useEffect } from 'react'

// Temporary players data
const players = [
  { name: 'K. Mbappé', rating: '8.8', club: 'Real Madrid' },
  { name: 'E. Haaland', rating: '8.6', club: 'Man City' },
  { name: 'L. Yamal', rating: '8.4', club: 'Barcelona' },
  { name: 'M. Salah', rating: '8.2', club: 'Liverpool' },
  { name: 'V. Osimhen', rating: '8.1', club: 'Galatasaray' },
]

function App() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get football matches from Backend API
  async function getGames() {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('http://localhost:3000/api/games')

      if (!response.ok) {
        throw new Error(`Erreur serveur: ${response.status}`)
      }

      const result = await response.json()

      if (result.error) {
        throw new Error(JSON.stringify(result.error))
      }

      setGames(result.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Load matches automatically
  useEffect(() => {
    getGames()
  }, [])

  // Convert API-Football match to dashboard format
  const formatGame = (game) => ({
    id: game.fixture.id,
    leagueId: game.league?.id,
    league: game.league?.name || 'Football',
    leagueLogo: game.league?.logo || '',
    country: game.league?.country || '',
    home: game.teams?.home?.name || 'Home Team',
    away: game.teams?.away?.name || 'Away Team',
    score: `${game.goals?.home ?? '-'} - ${game.goals?.away ?? '-'}`,
    status: game.fixture?.status?.short || 'NS',
    time: new Date(game.fixture.date).toLocaleTimeString('fr-MA', {
      timeZone: 'Africa/Casablanca',
      hour: '2-digit',
      minute: '2-digit',
    }),
    homeLogo: game.teams?.home?.logo,
    awayLogo: game.teams?.away?.logo,
  })

  // Sort all matches by date
  const sortedGames = [...games].sort(
    (a, b) => new Date(a.fixture.date) - new Date(b.fixture.date)
  ).slice(0, 9)

  // Group matches by league
  const leagueGroups = Object.values(
    sortedGames.reduce((groups, game) => {
      const leagueId = game.league?.id || 'other'

      if (!groups[leagueId]) {
        groups[leagueId] = {
          id: leagueId,
          name: game.league?.name || 'Other competitions',
          logo: game.league?.logo || '',
          country: game.league?.country || '',
          matches: [],
        }
      }

      groups[leagueId].matches.push(formatGame(game))

      return groups
    }, {})
  ).sort((a, b) => a.name.localeCompare(b.name))

  // Count live matches
  const liveStatuses = ['1H', '2H', 'HT', 'ET', 'BT', 'P', 'LIVE']

  const liveMatches = games.filter(game =>
    liveStatuses.includes(game.fixture?.status?.short)
  )

  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="dashboard">

          <FeaturedPlayer
            name="Football"
            club="World Football"
            country="International"
            goals={0}
            assists={0}
            rating={0}
          />

          {/* Matches grouped by league */}

          {loading && <p>Loading football matches...</p>}

          {error && (
            <p className="error-message">
              Error loading matches: {error}
            </p>
          )}

          {!loading && !error && games.length === 0 && (
            <p>No matches available for this date.</p>
          )}

          {!loading && !error && leagueGroups.length > 0 && (
            <div className="matches-grid leagues-grid">
              {leagueGroups.map(league => (
                <MatchSection
                  key={league.id}
                  title={league.name}
                  leagueLogo={league.logo}
                  country={league.country}
                  matches={league.matches}
                />
              ))}
            </div>
          )}

          {/* Live Matches Count */}

          {!loading && liveMatches.length > 0 && (
            <p className="live-matches-count">
              🔴 {liveMatches.length} Live Match(es)
            </p>
          )}
          {/* <PlayersTable /> */}
          <CurrentSquad />
          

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