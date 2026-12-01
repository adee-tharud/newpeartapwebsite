import { useEffect } from 'react'
import type Lenis from 'lenis'

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)')
    let scroll: Lenis | undefined
    let disposed = false

    function syncPreference() {
      if (!preference.matches) {
        scroll?.destroy()
        scroll = undefined
        return
      }

      // The native scroll behavior also works when this optional module fails to load.
      void import('lenis').then(({ default: Lenis }) => {
        if (!disposed && preference.matches) {
          scroll ??= new Lenis({ autoRaf: true, anchors: true, lerp: 0.16, syncTouch: false })
        }
      }).catch(() => undefined)
    }

    syncPreference()
    preference.addEventListener('change', syncPreference)

    return () => {
      disposed = true
      preference.removeEventListener('change', syncPreference)
      scroll?.destroy()
    }
  }, [])

  return null
}
