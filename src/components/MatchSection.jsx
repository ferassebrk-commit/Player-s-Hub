
import MatchCard from './MatchCard'

function MatchSection({ title, matches, tomorrow = false }) {
  return (
    <section className="panel matches-panel">
      <div className="panel-heading">
        <h2>{title}</h2>
        {!tomorrow && <span className="live-dot">● Live</span>}
      </div>

      {matches.map((match, index) => (
        <MatchCard
          key={index}
          match={match}
          tomorrow={tomorrow}
        />
      ))}
    </section>
  )
}

export default MatchSection
