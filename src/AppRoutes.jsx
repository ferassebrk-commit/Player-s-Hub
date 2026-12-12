import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import { LoadingCards } from './components/Experience'

const Soutenance = lazy(() => import('./components/Soutenance'))

export default function AppRoutes() {
  return <BrowserRouter>
    <Routes>
      <Route path="/soutenance" element={<Suspense fallback={<LoadingCards label="Chargement"/>}><Soutenance/></Suspense>}/>
      <Route path="/players/:slug" element={<App />} />
      <Route path="/clubs/:clubId" element={<App />} />
      <Route path="*" element={<App />} />
    </Routes>
  </BrowserRouter>
}
