import PageContainer from '../components/PageContainer'
import SectionHeading from '../components/SectionHeading'
import PromoVideo from './PromoVideo'

const recap = [
  { label: 'Check in', detail: 'One tap, about two seconds' },
  { label: 'Missed it?', detail: 'Friendly reminders first' },
  { label: 'Still no reply', detail: 'Your circle is alerted' },
]

export default function VideoDemoSection() {
  return (
    <section aria-labelledby="video-title" className="bg-surface-blue">
      <PageContainer className="grid items-center gap-14 py-24 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 lg:gap-24 lg:py-28">
        <div className="flex justify-center md:w-[18.75rem] md:justify-start"><PromoVideo /></div>
        <div className="min-w-0 max-w-xl">
          <SectionHeading id="video-title">See a day with PearTap.</SectionHeading>
          <p id="video-summary" className="mt-5 text-lg leading-relaxed text-muted">
            One tap in the evening, and the rest of your night is yours. No calls to make, no texts to answer. PearTap only speaks up if a check-in is missed, and then it starts gently.
          </p>
          <dl className="mt-8 divide-y divide-border border-y border-border">
            {recap.map(({ label, detail }) => (
              <div key={label} className="flex justify-between gap-4 py-4">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-right text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageContainer>
    </section>
  )
}
