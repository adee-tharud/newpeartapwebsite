import googlePlay from '../assets/peartap/google-play-light.svg'
import shield from '../assets/peartap/privacy-shield.svg'
import PageContainer from '../components/PageContainer'
import CheckInDemo from './CheckInDemo'

export default function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-surface-blue">
      <PageContainer className="grid items-center gap-14 pt-14 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div className="min-w-0">
          <h1 id="hero-title" className="max-w-[12ch] text-[clamp(2.55rem,11vw,2.75rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-secondary sm:text-[4rem] lg:text-[4.75rem]">
            Live alone, never unnoticed.
          </h1>
          <p className="mt-6 max-w-[33rem] text-lg leading-relaxed text-muted sm:text-xl">
            PearTap is a free daily check-in app for people who live alone. Tap once to say you’re okay. If you miss a check-in, PearTap sends reminders before alerting your trusted circle.
          </p>
          <a href="#download" className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-primary px-6 py-3 font-semibold text-inverse transition-colors hover:bg-secondary">
            <img src={googlePlay} width="20" height="20" alt="" />
            Join the Android beta
          </a>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <img src={shield} width="16" height="16" alt="" className="shrink-0" />
            No tracking, no location sharing. Just one tap.
          </p>
        </div>
        <CheckInDemo />
      </PageContainer>
    </section>
  )
}
