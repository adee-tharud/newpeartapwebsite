import { supportEmail } from '../content/site'
import BrandMark from './BrandMark'
import PageContainer from './PageContainer'

export default function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-canvas">
      <PageContainer className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a href="#top" aria-label="PearTap home" className="inline-flex items-center gap-2.5 text-[1.375rem] font-extrabold tracking-[-0.02em] text-primary">
            <BrandMark size="footer" />
            PearTap
          </a>
          <p className="mt-1 text-sm text-muted">Live alone, never unnoticed.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <a className="hover:text-primary" aria-label="Request the privacy policy by email" href={`mailto:${supportEmail}?subject=PearTap%20Privacy%20Policy`}>Privacy</a>
          <a className="hover:text-primary" aria-label="Request the terms by email" href={`mailto:${supportEmail}?subject=PearTap%20Terms`}>Terms</a>
          <a className="hover:text-primary" href="#faq">Support</a>
          <span>© 2026 PearTap</span>
        </div>
      </PageContainer>
    </footer>
  )
}
