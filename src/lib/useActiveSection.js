import { useEffect, useState } from 'react'

// Id of the page section currently in view, for marking the menu. Returns null until a
// section crosses the middle band of the screen, or when IntersectionObserver is missing.
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  const key = ids.join(' ')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of key.split(' ')) {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [key])

  return active
}
