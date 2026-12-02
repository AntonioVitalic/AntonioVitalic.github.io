import { useEffect, useState } from 'react'

/** Returns the index of the section being read. At the end of the page, it's always the last one. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const reached = ids.findLastIndex((id) => {
        const section = document.getElementById(id)
        return section !== null && section.getBoundingClientRect().top <= innerHeight * 0.35
      })
      setActive(atEnd ? ids.length - 1 : Math.max(0, reached))
    }
    const queue = () => { frame ||= requestAnimationFrame(update) }

    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
    }
  }, [ids])

  return active
}
