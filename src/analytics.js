// PostHog analytics, loaded after the first render so it never delays the page.
// Cookieless (persistence: 'memory'), so the site needs no consent banner.
const TOKEN = 'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN'
const HOST = 'VITE_PUBLIC_POSTHOG_HOST'

export async function initAnalytics(env, load = () => import('posthog-js')) {
  const token = env[TOKEN]
  const host = env[HOST]
  if (!token || !host) {
    if (env.DEV) {
      const missing = !token ? TOKEN : HOST
      throw new Error(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`,
      )
    }
    return null
  }

  const { default: posthog } = await load()
  posthog.init(token, {
    api_host: host,
    defaults: '2026-08-30',
    persistence: 'memory',
    // Autocapture uncaught errors (window.onerror / unhandledrejection) as $exception events
    capture_exceptions: true,
    // Identifies this app in PostHog Logs. Only posthog.logger lines are exported.
    logs: { serviceName: 'portfolio-cv-2026', environment: env.MODE },
  })
  posthog.logger.info('app_mounted', { mode: env.MODE })
  return posthog
}
