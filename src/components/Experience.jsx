import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { dismiss, notify } from '../store/notifications'

export function ThemeSwitch() {
  const [light,setLight] = useState(() => document.documentElement.dataset.theme === 'light')
  const dispatch = useDispatch()
  const label = light ? 'Mode sombre' : 'Mode clair'
  function toggle() {
    const theme = light ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    setLight(!light)
    try {
      localStorage.setItem('players-hub:theme',theme)
    } catch {
      dispatch(notify('Thème appliqué pour cette visite uniquement.'))
    }
  }
  return <button className="theme-switch" aria-label={label} title={label} onClick={toggle}>
    <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"
      fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {light ? <path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/> :
        <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>}
    </svg>
  </button>
}

export function Toast() {
  const toast = useSelector(state => state.notification)
  const dispatch = useDispatch()
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => dispatch(dismiss()),4000)
    return () => clearTimeout(timer)
  },[toast,dispatch])
  return <div role="status" aria-live="polite" aria-atomic="true">
    {toast && <div className="toast">
      <span aria-hidden="true">✓</span>{toast.message}
      <button aria-label="Fermer la notification" onClick={()=>dispatch(dismiss())}>×</button>
    </div>}
  </div>
}

export function LoadingCards({label}) {
  return <section className="loading-cards" role="status" aria-label={label}>
    <div aria-hidden="true"/>
    <div className="demo-grid" aria-hidden="true">
      {Array.from({length:6},(_,i)=><div key={i}/>)}
    </div>
  </section>
}
