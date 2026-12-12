import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { authenticate, enterDemo, logout, renameCoach, selectUser } from '../store/authSlice'
import { selectBudget, selectTeam, selectScores } from '../store/fantasySlice'
import './Account.css'

export default function Account() {
  const { pathname, state } = useLocation()
  const register = pathname === '/register'
  const profile = pathname === '/profile'
  const user = useSelector(selectUser)
  const team = useSelector(selectTeam)
  const budget = useSelector(selectBudget)
  const scores = useSelector(selectScores)
  const dispatch = useDispatch()
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  const target = state?.returnTo
  if (user && !profile) {
    const safe = typeof target === 'string' && /^\/(fantasy|leaderboard|profile|players\/[a-z0-9-]+)(\?.*)?$/.test(target)
    return <Navigate replace to={safe ? target : '/profile'}/>
  }

  async function run(action) {
    setBusy(true)
    setError('')
    try {
      const problem = await dispatch(action)
      if (problem) setError(problem)
    } catch {
      setError('Action impossible. Vérifie le stockage du navigateur et utilise localhost ou HTTPS.')
    } finally {
      setBusy(false)
    }
  }

  function submit(event) {
    event.preventDefault()
    const { name,email,password,confirm } = Object.fromEntries(new FormData(event.currentTarget))
    if (profile) return run(renameCoach(name))
    if (register && password !== confirm) return setError('Les mots de passe ne correspondent pas.')
    run(authenticate({register,name,email,password}))
  }

  const nickname = <label>Pseudo<input name="name" required minLength={2} maxLength={30}
    defaultValue={user?.name} autoComplete="nickname" placeholder="Coach Atlas"/></label>
  return <div className="account">
    <section className="account-banner">
      <span className="label">PLAYER’S HUB · FANTASY</span>
      <h1>{profile ? user.name : register ? 'Créer un compte' : 'Connexion'}</h1>
      <p>{profile ? user.email || 'Équipe de démonstration' : 'Retrouve ton équipe et choisis ton onze.'}</p>
    </section>
    <section className="panel account-panel">
      {profile ? <>
        <div className="coach-stats">
          <span>Effectif<b>{team.length}/15</b></span>
          <span>Budget<b>{budget} M</b></span>
          <span>Journée 1<b>{scores.reduce((sum,p)=>sum+p.score,0)} pts</b></span>
        </div>
        <Link to="/fantasy">Gérer mon équipe →</Link>
        <Link to="/leaderboard">Voir mon classement →</Link>
        {user.email && <form onSubmit={submit}>{nickname}
          <button disabled={busy}>Enregistrer le pseudo</button>
        </form>}
        <button disabled={busy} onClick={()=>run(logout())}>Se déconnecter</button>
      </> : <>
        <p>Simulation locale sur cet appareil. Utilise une adresse fictive et un mot de passe de démonstration.</p>
        <form onSubmit={submit}>
          {register && nickname}
          <label>Adresse e-mail<input name="email" required type="email" placeholder="coach@example.test" autoComplete="username"/></label>
          <label>Mot de passe<input name="password" required type="password" minLength={8} placeholder="8 caractères minimum"
            autoComplete={register?'new-password':'current-password'}/></label>
          {register && <label>Confirmer le mot de passe<input required name="confirm" type="password" autoComplete="new-password"/></label>}
          <button className="account-primary" disabled={busy}>{busy?'Chargement…':register?'Créer mon compte':'Se connecter'}</button>
        </form>
        <Link to={register?'/login':'/register'} state={state}>{register?'Déjà inscrit ? Se connecter':'Créer un compte →'}</Link>
        <button disabled={busy} onClick={()=>run(enterDemo())}>Continuer en mode démo</button>
      </>}
      {error && <p role="alert">{error}</p>}
    </section>
  </div>
}
