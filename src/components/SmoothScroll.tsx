import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let scroll: Lenis | undefined

    function syncPreference() {
      if (preference.matches) {
        scroll ??= new Lenis({ autoRaf: true, anchors: true, lerp: 0.16, syncTouch: false })
      } else {
        scroll?.destroy()
        scroll = undefined
      }
    }

    syncPreference()
    preference.addEventListener('change', syncPreference)

    return () => {
      preference.removeEventListener('change', syncPreference)
      scroll?.destroy()
    }
  }, [])

  return null
}
