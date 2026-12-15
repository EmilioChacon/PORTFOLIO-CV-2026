import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'
import posthog from 'posthog-js'

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST

if (posthogToken && posthogHost) {
  posthog.init(posthogToken, {
    api_host: posthogHost,
    defaults: '2026-08-30',
    // Cookieless: keep identifiers in memory only, so the site needs no consent banner.
    persistence: 'memory',
    // Autocapture uncaught errors (window.onerror / unhandledrejection) as $exception events
    capture_exceptions: true,
    // Identifies this app in PostHog Logs. Only posthog.logger lines are exported
    // (console autocapture stays off so existing console output is not forwarded).
    logs: {
      serviceName: 'portfolio-cv-2026',
      environment: import.meta.env.MODE,
    },
  })
  posthog.logger.info('app_boot', { mode: import.meta.env.MODE })
} else if (import.meta.env.DEV) {
  const missing = !posthogToken
    ? 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN'
    : 'VITE_PUBLIC_POSTHOG_HOST'
  throw new Error(
    `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App facet={document.documentElement.dataset.facet} />
  </StrictMode>,
)

if (posthogToken && posthogHost) {
  posthog.logger.info('app_mounted', { root_found: true })
}
