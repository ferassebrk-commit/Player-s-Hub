function MatchCard({ match }) {
  const liveStatuses = ['1H', '2H', 'HT', 'ET', 'BT', 'P', 'LIVE']
  const finishedStatuses = ['FT', 'AET', 'PEN']
  const upcomingStatuses = ['NS', 'TBD']

  const isLive = liveStatuses.includes(match.status)
  const isFinished = finishedStatuses.includes(match.status)
  const isUpcoming = upcomingStatuses.includes(match.status)

  const getStatus = () => {
    if (isLive) return 'LIVE'
    if (isFinished) return 'FINISHED'
    if (isUpcoming) return 'UPCOMING'
    return match.status
  }

  return (
    <div className="match-card">

      <div className="match-teams">

        <div className="team">
          {match.homeLogo ? (
            <img
              src={match.homeLogo}
              alt={match.home}
              className="team-logo"
            />
          ) : (
            <span className="team-logo">⚽</span>
          )}

          <span>{match.home}</span>
        </div>

        <strong>
          {isUpcoming ? match.time : match.score}
        </strong>

        <div className="team">
          {match.awayLogo ? (
            <img
              src={match.awayLogo}
              alt={match.away}
              className="team-logo"
            />
          ) : (
            <span className="team-logo">⚽</span>
          )}

          <span>{match.away}</span>
        </div>

      </div>

      <div
        className={`match-status ${isLive ? 'live' : ''} ${isUpcoming ? 'upcoming' : ''}`}
      >
        {getStatus()}
      </div>

    </div>
  )
}

export default MatchCard