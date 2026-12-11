import type { ReactNode } from 'react'
import PageContainer from './PageContainer'
import SiteLayout from './SiteLayout'

const linkStyles = '[&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-secondary'

export default function LegalPage({ title, effectiveDate, effectiveDateLabel, introduction, sections }: {
  title: string
  effectiveDate: string
  effectiveDateLabel: string
  introduction: ReactNode
  sections: { id: string; heading: string; content: ReactNode }[]
}) {
  return (
    <SiteLayout homePath="/">
      <header className="border-b border-border bg-surface-blue/55">
        <PageContainer className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm font-semibold text-muted">
            Effective <time dateTime={effectiveDate}>{effectiveDateLabel}</time>
          </p>
          <p className={`mt-5 max-w-[66ch] text-base leading-relaxed text-muted sm:text-lg ${linkStyles}`}>
            {introduction}
          </p>
        </PageContainer>
      </header>
      <PageContainer className="grid gap-9 py-9 sm:py-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="On this page" className="self-start rounded-2xl border border-border bg-inverse p-5 lg:sticky lg:top-24">
          <p className="px-2 text-sm font-bold text-secondary">On this page</p>
          <ul className="mt-2">
            {sections.map(({ id, heading }) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-lg px-2 py-2 text-sm font-medium text-muted hover:bg-surface-blue hover:text-primary">
                  {heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-[72ch] divide-y divide-border">
          {sections.map(({ id, heading, content }) => (
            <section key={id} aria-labelledby={id} className="py-7 first:pt-0 last:pb-0">
              <h2 id={id} className="mb-3 text-2xl font-bold tracking-tight text-secondary">
                {heading}
              </h2>
              <div className={`space-y-4 leading-relaxed text-muted [&_h3]:font-bold [&_h3]:text-ink [&_li::marker]:text-primary [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 ${linkStyles}`}>
                {content}
              </div>
            </section>
          ))}
        </article>
      </PageContainer>
    </SiteLayout>
  )
}
