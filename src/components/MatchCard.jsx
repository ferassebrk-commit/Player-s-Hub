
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

export default MatchCard
