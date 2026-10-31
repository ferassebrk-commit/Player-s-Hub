
import { useEffect, useState } from 'react'

function PlayersTable() {
  const [players, setPlayers] = useState([])
  const [competitions, setCompetitions] = useState([])
  const [selectedCompetition, setSelectedCompetition] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchPlayers() {
      try {
        const response = await fetch(
          'http://localhost:3000/api/players?team=33&season=2024'
        )

        if (!response.ok) {
          throw new Error('Unable to load players')
        }

        const result = await response.json()

        if (result.error) {
          throw new Error(JSON.stringify(result.error))
        }

        const data = result.data || []

        setPlayers(data)

        // Get all competitions without duplicates
        const leagues = []

        data.forEach((item) => {
          item.statistics?.forEach((stat) => {
            const exists = leagues.some(
              (league) => league.id === stat.league.id
            )

            if (!exists) {
              leagues.push(stat.league)
            }
          })
        })

        setCompetitions(leagues)

        if (leagues.length > 0) {
          setSelectedCompetition(String(leagues[0].id))
        }

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPlayers()
  }, [])

  // Filter players by selected competition
  const filteredPlayers = players
    .map((item) => {
      const stats = item.statistics?.find(
        (stat) => String(stat.league.id) === selectedCompetition
      )

      if (!stats) return null

      return {
        id: item.player.id,
        name: item.player.name,
        photo: item.player.photo,
        age: item.player.age,
        nationality: item.player.nationality,
        club: stats.team.name,
        position: stats.games.position,
        appearances: stats.games.appearences,
        goals: stats.goals.total,
        assists: stats.goals.assists,
        rating: stats.games.rating
      }
    })
    .filter(Boolean)

  return (
    <section className="panel players-table-panel">

      <div className="players-table-header">
        <div>
          <h2>Players Statistics</h2>
          <p>Players by competition - Season 2024</p>
        </div>

        <select
          value={selectedCompetition}
          onChange={(e) => setSelectedCompetition(e.target.value)}
          disabled={loading || competitions.length === 0}
        >
          {competitions.map((league) => (
            <option key={league.id} value={league.id}>
              {league.name}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading players...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="players-table-scroll">
          <table className="players-table">

            <thead>
              <tr>
                <th>Player</th>
                <th>Age</th>
                <th>Nationality</th>
                <th>Club</th>
                <th>Position</th>
                <th>Apps</th>
                <th>Goals</th>
                <th>Assists</th>
                <th>Rating</th>
              </tr>
            </thead>

            <tbody>
              {filteredPlayers.map((player) => (
                <tr key={player.id}>
                  <td>
                    <div className="player-table-info">
                      <img src={player.photo} alt={player.name} />
                      <span>{player.name}</span>
                    </div>
                  </td>

                  <td>{player.age ?? '-'}</td>
                  <td>{player.nationality ?? '-'}</td>
                  <td>{player.club ?? '-'}</td>
                  <td>{player.position ?? '-'}</td>
                  <td>{player.appearances ?? 0}</td>
                  <td>{player.goals ?? 0}</td>
                  <td>{player.assists ?? 0}</td>
                  <td>{player.rating ?? '-'}</td>
                </tr>
              ))}

              {filteredPlayers.length === 0 && (
                <tr>
                  <td colSpan="9">No players found</td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      )}

    </section>
  )
}

export default PlayersTable
