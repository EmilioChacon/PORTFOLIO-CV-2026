import { describe, it, expect, vi } from 'vitest'
import { initAnalytics } from './analytics.js'

function fakePosthog() {
  return { init: vi.fn(), logger: { info: vi.fn() } }
}

describe('initAnalytics', () => {
  it('does nothing in production when the PostHog variables are missing', async () => {
    const load = vi.fn()
    await expect(initAnalytics({ DEV: false, MODE: 'production' }, load)).resolves.toBeNull()
    expect(load).not.toHaveBeenCalled()
  })

  it('reports the missing variable in development', async () => {
    const env = { DEV: true, MODE: 'development', VITE_PUBLIC_POSTHOG_HOST: 'https://eu.i.posthog.com' }
    await expect(initAnalytics(env, vi.fn())).rejects.toThrow(/VITE_PUBLIC_POSTHOG_PROJECT_TOKEN/)
  })

  it('loads PostHog lazily and starts it cookieless', async () => {
    const posthog = fakePosthog()
    const load = vi.fn().mockResolvedValue({ default: posthog })
    const env = {
      DEV: false,
      MODE: 'production',
      VITE_PUBLIC_POSTHOG_PROJECT_TOKEN: 'phc_test',
      VITE_PUBLIC_POSTHOG_HOST: 'https://eu.i.posthog.com',
    }
    await expect(initAnalytics(env, load)).resolves.toBe(posthog)
    expect(load).toHaveBeenCalledOnce()
    const [token, options] = posthog.init.mock.calls[0]
    expect(token).toBe('phc_test')
    expect(options).toMatchObject({ api_host: 'https://eu.i.posthog.com', persistence: 'memory', capture_exceptions: true })
  })
})
