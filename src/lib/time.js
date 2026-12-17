// Local-time helpers for the hero clock line. Everything runs in the visitor's browser.

export function formatTime(timeZone, date) {
  return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(date)
}

// Minutes a time zone is ahead of UTC at a given moment. Correct across daylight-saving
// changes and in half-hour zones, because it reads the wall-clock time Intl reports.
function offsetMinutes(timeZone, date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date)
  const p = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  const wallClockAsUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second)
  return Math.round((wallClockAsUtc - date.getTime()) / 60000)
}

// "6 h ahead of you (01:14 your time)", "4 h 30 min behind you (…)" or "same time zone as you".
// Throws RangeError when either zone is unknown.
export function timeDifference(homeZone, visitorZone, date) {
  const diff = offsetMinutes(homeZone, date) - offsetMinutes(visitorZone, date)
  if (diff === 0) return 'same time zone as you'
  const hours = Math.floor(Math.abs(diff) / 60)
  const minutes = Math.abs(diff) % 60
  const span = minutes ? `${hours} h ${minutes} min` : `${hours} h`
  return `${span} ${diff > 0 ? 'ahead of' : 'behind'} you (${formatTime(visitorZone, date)} your time)`
}
