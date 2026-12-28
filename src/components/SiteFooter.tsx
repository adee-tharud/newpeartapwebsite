import { socialLinks } from '../content/site'
import BrandMark from './BrandMark'
import PageContainer from './PageContainer'

export default function SiteFooter({ homePath }: { homePath: string }) {
  return (
    <footer className="border-t border-footer-divider bg-footer text-sm font-medium text-footer-text">
      <PageContainer className="py-10 sm:pt-12 sm:pb-15">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-footer-divider pb-6">
          <div>
            <a href={homePath || '#top'} aria-label="PearTap home" className="flex w-fit items-center gap-2.5 text-[1.4375rem] leading-[1.875rem] font-extrabold tracking-[-0.02em] text-primary">
              <BrandMark size="footer" />
              PearTap
            </a>
            <p className="mt-2">Live alone, never unnoticed.</p>
          </div>
          <nav aria-label="Social media" className="flex gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`PearTap on ${label}`}
                className="grid size-11 place-items-center rounded-full border border-border text-muted hover:bg-surface-blue hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon aria-hidden="true" className="size-5" />
              </a>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-7">
          <span>© 2026 PearTap</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
            <a className="hover:text-primary" href="/privacy/">Privacy Policy</a>
            <a className="hover:text-primary" href="/terms/">Terms and Conditions</a>
            <a className="hover:text-primary" href={homePath + '#faq'}>Support</a>
          </nav>
        </div>
      </PageContainer>
    </footer>
  )
}
