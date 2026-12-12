import { Kit } from './Football'
import { Link } from 'react-router-dom'
import { crests } from '../data/media'

function MatchCard({ match }) {
  const liveStatuses = ['1H', '2H', 'HT', 'ET', 'BT', 'P', 'LIVE']
  const finishedStatuses = ['FT', 'AET', 'PEN']
  const upcomingStatuses = ['NS', 'TBD']

  const isLive = liveStatuses.includes(match.status)
  const isFinished = finishedStatuses.includes(match.status)
  const isUpcoming = upcomingStatuses.includes(match.status)

  const getStatus = () => {
    if (isLive) return 'LIVE'
    if (isFinished) return 'Terminé'
    if (isUpcoming) return 'À venir'
    return match.status
  }

  return (
    <div className="match-card">

      <div className="match-teams">

        <Link className="team" to={'/clubs/'+crests[match.home]}>
          {match.homeLogo ? (
            <img
              src={match.homeLogo}
              alt={match.home}
              className="team-logo"
            />
          ) : (
            <Kit club={match.home}/>
          )}

          <span>{match.home}</span>
        </Link>

        <strong>
          {isUpcoming ? match.time : match.score}
        </strong>

        <Link className="team" to={'/clubs/'+crests[match.away]}>
          {match.awayLogo ? (
            <img
              src={match.awayLogo}
              alt={match.away}
              className="team-logo"
            />
          ) : (
            <Kit club={match.away}/>
          )}

          <span>{match.away}</span>
        </Link>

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
