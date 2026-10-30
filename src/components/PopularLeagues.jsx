
const leagues = [
  'Premier League',
  'La Liga',
  'Serie A',
  'Bundesliga',
  'Ligue 1',
  'Champions League',
]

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

export default PopularLeagues
