import { useEffect, useState } from 'react'
import { content } from '../content/index.js'
import { formatTime, timeDifference } from '../lib/time.js'

const browserZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone

// The difference with the visitor's own time, or null when their zone cannot be read.
// The zone never leaves the browser.
function differenceFor(getVisitorZone, homeZone, now) {
  try {
    return timeDifference(homeZone, getVisitorZone(), now)
  } catch {
    return null
  }
}

export default function Clock({ getVisitorZone = browserZone }) {
  const { city, timeZone } = content.profile
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  const difference = differenceFor(getVisitorZone, timeZone, now)
  return (
    <p className="mb-6 text-body-md text-ink-muted">
      It's <strong className="font-bold text-ink tabular-nums">{formatTime(timeZone, now)}</strong> in {city}
      {difference && ` · ${difference}`}
    </p>
  )
}
