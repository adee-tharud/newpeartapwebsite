import heart from '../assets/peartap/timeline-heart.svg'
import moon from '../assets/peartap/timeline-moon.svg'
import reminder from '../assets/peartap/timeline-reminder.svg'
import circle from '../assets/peartap/timeline-circle.svg'
import PageContainer from '../components/PageContainer'
import SectionHeading from '../components/SectionHeading'
import { reminders, timeline } from '../content/site'

const icons = { 'check-in': heart, protection: moon, reminders: reminder, alert: circle }

function ReminderPreview() {
  return (
    <ul className="mt-5 max-w-md space-y-2">
      {reminders.map(({ time, message }) => (
        <li key={time} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 rounded-2xl bg-surface-blue px-4 py-3 text-sm">
          <span className="shrink-0 text-xs font-semibold text-primary">{time}</span>
          <span>{message}</span>
        </li>
      ))}
    </ul>
  )
}

function AlertPreview() {
  return (
    <div className="mt-5 max-w-md space-y-1.5 rounded-2xl border border-alert/25 bg-alert-soft px-4 py-4 text-sm">
      <p className="font-semibold text-alert-text">PearTap alert · to Nimali</p>
      <p className="font-medium">Adeesha hasn’t checked in today. Last check-in was yesterday at 7:42 PM.</p>
      <p className="text-muted">Could you give them a call or stop by?</p>
    </div>
  )
}

export default function HowItWorksSection() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-inverse">
      <PageContainer className="grid gap-14 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-32">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="how-title" large>What happens after you tap.</SectionHeading>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">Most days, nothing at all. Here’s how PearTap handles the day you don’t check in.</p>
        </div>
        <ol className="relative before:absolute before:top-3 before:bottom-3 before:left-[1.1875rem] before:w-px before:bg-border">
          {timeline.map(({ id, label, title, body }) => (
            <li key={id} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 pb-12 last:pb-0 sm:gap-6 sm:pb-14">
              <div className={`grid size-10 place-items-center rounded-full ${id === 'alert' ? 'bg-alert' : 'bg-surface-blue'}`}>
                <img src={icons[id]} width="18" height="18" alt="" />
              </div>
              <div className="max-w-lg pt-1.5">
                <p className={`text-sm font-semibold ${id === 'alert' ? 'text-alert-text' : 'text-primary'}`}>{label}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted">{body}</p>
                {id === 'reminders' && <ReminderPreview />}
                {id === 'alert' && <AlertPreview />}
              </div>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  )
}
