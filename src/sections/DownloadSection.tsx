import eveningPhoto from '../assets/peartap/download-evening.webp'
import eveningPhotoMobile from '../assets/peartap/download-evening-mobile.webp'
import BrandMark from '../components/BrandMark'
import PageContainer from '../components/PageContainer'
import { betaSteps, supportEmail } from '../content/site'

export default function DownloadSection() {
  return (
    <section id="download" aria-labelledby="download-title" className="relative isolate overflow-hidden bg-vault text-inverse [&_:focus-visible]:outline-inverse">
      <picture className="pointer-events-none absolute inset-0 -z-20">
        <source media="(max-width: 639px)" srcSet={eveningPhotoMobile} width="701" height="772" />
        <img src={eveningPhoto} alt="" width="1600" height="820" loading="lazy" decoding="async" className="size-full object-cover object-[65%_40%]" />
      </picture>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-vault/80 via-vault/95 to-vault lg:bg-linear-to-r lg:from-vault lg:via-secondary/90 lg:to-vault/65" />
      <PageContainer className="grid gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <div className="w-fit rounded-[1.375rem] ring-2 ring-inverse/30"><BrandMark size="download" /></div>
          <h2 id="download-title" className="mt-6 text-4xl leading-[1.06] font-extrabold tracking-[-0.035em] text-balance sm:text-5xl lg:text-[3.5rem]">
            Join the PearTap Android beta
          </h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed">
            <strong>Be one of the first to try PearTap.</strong> Test the app on your Android phone, tell us what works and what doesn’t, and help shape it before launch. It’s free.
          </p>
          <p className="mt-5 max-w-prose leading-relaxed">
            <strong>You’ll need:</strong> an Android phone and a Google account. Use <strong>the same account</strong> for all three steps.
          </p>
        </div>
        <div className="rounded-3xl bg-canvas p-5 text-ink sm:p-8">
          <ol className="divide-y divide-border">
            {betaSteps.map(({ title, instruction, action, label, href }, index) => (
              <li key={href} className="py-6 first:pt-0 last:pb-0">
                <h3 className="text-xl font-bold text-secondary">Step {index + 1}: {title}</h3>
                <p className="mt-2 text-muted">
                  {instruction}{action && <> <strong>{action}</strong>.</>}
                </p>
                <a href={href} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2.5 text-center font-semibold text-inverse transition-colors hover:bg-secondary focus-visible:outline-primary">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-5 leading-relaxed lg:col-span-2 lg:grid-cols-2 lg:gap-x-16">
          <p className="text-lg lg:row-span-2">
            <strong>Please stay in the test for at least 14 days.</strong> Open PearTap daily, tap “I’m okay,” and send your feedback to{' '}
            <a className="font-semibold underline underline-offset-4" href={`mailto:${supportEmail}`}>{supportEmail}</a>.
          </p>
          <p className="italic text-inverse/90">
            Seeing “App not available”? Check that you’re signed in with the account that joined the group, then wait a few minutes and try again.
          </p>
          <p className="italic text-inverse/90">
            This is a test version, so you may find bugs. Please don’t rely on it as your only safety check. PearTap is not an emergency service.
          </p>
        </div>
      </PageContainer>
    </section>
  )
}
