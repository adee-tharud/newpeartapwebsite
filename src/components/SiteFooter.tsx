import BrandMark from './BrandMark'
import PageContainer from './PageContainer'

export default function SiteFooter({ homePath }: { homePath: string }) {
  return (
    <footer className="border-t border-border/70 bg-canvas">
      <PageContainer className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a href={homePath || '#top'} aria-label="PearTap home" className="inline-flex items-center gap-2.5 text-[1.375rem] font-extrabold tracking-[-0.02em] text-primary">
            <BrandMark size="footer" />
            PearTap
          </a>
          <p className="mt-1 text-sm text-muted">Live alone, never unnoticed.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <a className="hover:text-primary" href="/privacy/">Privacy Policy</a>
          <a className="hover:text-primary" href="/terms/">Terms and Conditions</a>
          <a className="hover:text-primary" href={homePath + '#faq'}>Support</a>
          <span>© 2026 PearTap</span>
        </div>
      </PageContainer>
    </footer>
  )
}
