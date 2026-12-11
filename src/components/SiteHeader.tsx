import { useRef, useState } from 'react'
import BrandMark from './BrandMark'
import PageContainer from './PageContainer'
import { navigation } from '../content/site'

export default function SiteHeader({ homePath }: { homePath: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="sticky top-0 z-30 border-b border-border/70 bg-canvas/85 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <PageContainer className="flex h-16 items-center justify-between gap-3 max-[360px]:gap-2 md:gap-6">
        <a href={homePath || '#top'} aria-label="PearTap home" className="flex shrink-0 items-center gap-2.5 text-[1.375rem] font-extrabold tracking-[-0.02em] text-primary max-[360px]:text-lg" onClick={() => setMenuOpen(false)}>
          <BrandMark />
          PearTap
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex lg:gap-8">
          {navigation.map(({ label, href }) => (
            <a key={href} href={homePath + href} className="text-[0.9375rem] font-medium text-muted hover:text-primary">{label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <a href={homePath + '#download'} onClick={() => setMenuOpen(false)} className="rounded-full bg-primary px-3.5 py-2.5 text-sm font-semibold text-inverse transition-colors hover:bg-secondary max-[360px]:px-2.5 sm:px-5">
            Launch status
          </a>
          <button
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg text-secondary hover:bg-surface-blue md:hidden"
          >
            <span className="h-0.5 w-[1.125rem] rounded-full bg-current" />
            <span className="h-0.5 w-[1.125rem] rounded-full bg-current" />
            <span className="h-0.5 w-[1.125rem] rounded-full bg-current" />
          </button>
        </div>
      </PageContainer>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full border-b border-border bg-canvas py-2 shadow-md shadow-secondary/10 md:hidden">
        <PageContainer>
          {navigation.map(({ label, href }) => (
            <a key={href} href={homePath + href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-ink hover:bg-surface-blue hover:text-primary">{label}</a>
          ))}
        </PageContainer>
      </nav>
    </header>
  )
}
