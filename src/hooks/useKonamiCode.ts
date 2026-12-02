import { useEffect, useRef } from 'react'

const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

/** Calls `onUnlock` when someone types the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A. */
export function useKonamiCode(onUnlock: () => void) {
  const unlock = useRef(onUnlock)

  useEffect(() => {
    unlock.current = onUnlock
  })

  useEffect(() => {
    let step = 0
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      if (key === code[step]) step++
      // A third ↑ still leaves the last two as the start of the code.
      else step = key !== code[0] ? 0 : step === 2 ? 2 : 1
      if (step === code.length) {
        step = 0
        unlock.current()
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])
}
