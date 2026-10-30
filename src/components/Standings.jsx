
function Standings() {
  const teams = [
    'Liverpool',
    'Man City',
    'Arsenal',
    'Aston Villa',
    'Tottenham',
  ]

  const points = [28, 25, 21, 19, 18]

  return (
    <section className="panel small-panel">
      <h2>Premier League Standings</h2>

      {teams.map((team, index) => (
        <div className="standing-row" key={team}>
          <span>{index + 1}</span>
          <span>{team}</span>
          <strong>{points[index]} pts</strong>
        </div>
      ))}
    </section>
  )
}

export default Standings
