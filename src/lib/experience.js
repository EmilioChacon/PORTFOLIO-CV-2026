// Helpers for the experience timeline.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function monthIndex(value) {
  const [name, year] = value.split(' ')
  const month = MONTHS.indexOf(name)
  if (month === -1 || !/^\d{4}$/.test(year)) throw new Error(`Unrecognised date "${value}" (expected "Mon YYYY")`)
  return Number(year) * 12 + month
}

const plural = (n, word, words) => `${n} ${n === 1 ? word : words}`

// Length of a role, counting the first and last month as LinkedIn does: "4 months", "1 yr 10 months".
// A role without an end date runs until `today`.
export function roleLength(start, end, today) {
  const last = end ? monthIndex(end) : today.getFullYear() * 12 + today.getMonth()
  const months = last - monthIndex(start) + 1
  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years && plural(years, 'yr', 'yrs'), rest && plural(rest, 'month', 'months')].filter(Boolean).join(' ')
}

// Consecutive entries that share a `group` go in one card; every other entry gets its own.
export function groupRoles(entries) {
  const groups = []
  for (const entry of entries) {
    const previous = groups.at(-1)
    if (entry.group && previous?.[0].group === entry.group) previous.push(entry)
    else groups.push([entry])
  }
  return groups
}

// Dates of a group of roles: the earliest start and the latest end, with no end while any role is current.
export function spanOf(roles) {
  const byMonth = (field) => (a, b) => monthIndex(a[field]) - monthIndex(b[field])
  const start = roles.toSorted(byMonth('start'))[0].start
  const current = roles.some((role) => !role.end)
  return { start, end: current ? undefined : roles.toSorted(byMonth('end')).at(-1).end }
}
