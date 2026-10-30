
function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">⚽</span>
        <span>Player's Hub</span>
      </div>

      <nav className="navigation">
        {['Home', 'Players', 'Competitions', 'Matches', 'Rankings'].map((item, index) => (
          <a href="#" className={index === 0 ? 'active' : ''} key={item}>
            <span>{['⌂', '♙', '♜', '⚽', '▤'][index]}</span>
            {item}
          </a>
        ))}
      </nav>

      <div className="sidebar-label">FAVORITES</div>

      {['Premier League', 'UEFA Champions League', 'Real Madrid'].map(item => (
        <a href="#" className="favorite" key={item}>★ {item}</a>
      ))}
    </aside>
  )
}

export default Sidebar
