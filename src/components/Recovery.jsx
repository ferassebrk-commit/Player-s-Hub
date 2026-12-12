import { Component } from 'react'

export default class Recovery extends Component {
  state = { failed:false }
  static getDerivedStateFromError() {
    return { failed:true }
  }
  render() {
    if (!this.state.failed) return this.props.children
    return <main className="account panel" role="alert">
      <h1>Page indisponible</h1>
      <p>Vérifie que le serveur local fonctionne, puis recharge la page.</p>
      <button onClick={()=>window.location.reload()}>Réessayer</button>
      <a href="/">Retour à l’accueil</a>
    </main>
  }
}
