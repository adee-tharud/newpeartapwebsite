import type { ReactNode } from 'react'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'

export default function SiteLayout({ children, homePath = '' }: {
  children: ReactNode
  homePath?: string
}) {
  return (
    <>
      <a href="#main" className="sr-only z-40 rounded-lg bg-inverse px-4 py-3 font-semibold text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <SiteHeader homePath={homePath} />
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter homePath={homePath} />
    </>
  )
}
