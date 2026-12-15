import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import { initAnalytics } from './analytics.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App facet={document.documentElement.dataset.facet} />
  </StrictMode>,
)

// Analytics loads after the first render; in development a missing variable is reported in the console.
initAnalytics(import.meta.env).catch((error) => console.error(error))
