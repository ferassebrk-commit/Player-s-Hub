
import { StrictMode } from 'react'
import Recovery from './components/Recovery'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRoutes from './AppRoutes.jsx'
import { Provider } from 'react-redux'
import { createAppStore } from './store/store'
import { Toast } from './components/Experience'
import './experience.css'

const store = createAppStore({
  getItem: key => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
  removeItem: key => localStorage.removeItem(key),
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Toast/>
      <Recovery>
        <AppRoutes/>
      </Recovery>
    </Provider>
  </StrictMode>,
)
