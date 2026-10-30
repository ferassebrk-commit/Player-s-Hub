
function PlayerList({ title, players, valuable = false }) {
  const marketValues = ['€180M', '€170M', '€150M', '€120M', '€100M']

  return (
    <section className="panel small-panel">
      <h2>{title}</h2>

      {players.map((player, index) => (
        <div className="player-row" key={player.name}>
          <span className="player-rank">{index + 1}</span>
          <span className="player-avatar">👤</span>
          <span className="player-name">{player.name}</span>

          <strong>
            {valuable ? marketValues[index] : player.rating}
          </strong>
        </div>
      ))}
    </section>
  )
}

export default PlayerList
