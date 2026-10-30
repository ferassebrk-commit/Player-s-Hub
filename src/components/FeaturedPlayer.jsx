

function FeaturedPlayer({ name, club, country, goals, assists, rating }) {
  return (
    <section className="featured-player">
      <div className="featured-decoration">01</div>

      <div className="featured-content">
        <span className="label">PLAYER OF THE WEEK</span>
        <h1>{name}</h1>
        <p>⚪ {club} <span>·</span> Forward <span>·</span> 🇫🇷 {country}</p>

        <div className="player-stats">
          <div><strong>{goals}</strong><span>Goals</span></div>
          <div><strong>{assists}</strong><span>Assists</span></div>
          <div><strong>{rating}</strong><span>Rating</span></div>
        </div>
      </div>

      <div className="featured-player-image">⚽</div>
      <button className="view-profile">View Profile →</button>
    </section>
  )
}

export default FeaturedPlayer
