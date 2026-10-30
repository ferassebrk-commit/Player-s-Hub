import MatchCard from './MatchCard'

function MatchSection({ title, matches = [], leagueLogo, country }) {
  return (
    <section className="panel matches-panel">

      <div className="panel-heading league-heading">

        <div className="league-title">
          {leagueLogo && (
            <img
              src={leagueLogo}
              alt={title}
              className="league-logo"
            />
          )}

          <div>
            <h2>{title}</h2>
            {country && <span className="league-country">{country}</span>}
          </div>
        </div>

        <span className="match-count">
          {matches.length} Match{matches.length > 1 ? 'es' : ''}
        </span>

      </div>

      {matches.length === 0 ? (
        <p>No matches available</p>
      ) : (
        matches.map(match => (
          <MatchCard
            key={match.id}
            match={match}
          />
        ))
      )}

    </section>
  )
}

export default MatchSection