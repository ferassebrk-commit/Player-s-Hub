
function Navbar() {
  return (
    <header className="topbar">
      <div className="mobile-brand">⚽ Player's Hub</div>

      <div className="breadcrumb">
        Home <span>/</span> Dashboard
      </div>

      <input  className="navbar-search"
        type="text"
        placeholder="⌕ Search players, clubs, competitions..."
      />

      <div className="topbar-actions">
        <span>♧</span>
        <span>♢</span>
        <span className="avatar">FB</span>
      </div>
    </header>
  )
}

export default Navbar
