import { useEffect, useState } from 'react'
import heart from '../assets/peartap/check-in-heart.svg'
import MaskIcon from '../components/MaskIcon'
import PhoneFrame from '../components/PhoneFrame'

const calendarDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const phoneTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
const checkInTime = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

const tabs = [
  { name: 'Home', icon: 'mask-[url(./assets/peartap/app-home.svg)]' },
  { name: 'Messages', icon: 'mask-[url(./assets/peartap/app-messages.svg)]' },
  { name: 'Circle', icon: 'mask-[url(./assets/peartap/app-circle.svg)]' },
  { name: 'Settings', icon: 'mask-[url(./assets/peartap/app-settings.svg)]' },
]

export default function CheckInDemo() {
  const [now, setNow] = useState<Date | null>(null)
  const [checkedAt, setCheckedAt] = useState<Date | null>(null)
  const checkedIn = checkedAt !== null && checkedAt.toDateString() === now?.toDateString()
  const confirmationTime = checkedAt && checkInTime.format(checkedAt)

  useEffect(() => {
    let timer: number
    function updateClock() {
      const current = new Date()
      setNow(current)
      timer = window.setTimeout(updateClock, 60_000 - current.getTime() % 60_000)
    }

    updateClock()
    return () => window.clearTimeout(timer)
  }, [])

  function checkIn() {
    if (checkedIn) return
    const current = new Date()
    setNow(current)
    setCheckedAt(current)
  }

  return (
    <figure className="relative flex min-w-0 justify-center lg:justify-end" aria-label="Interactive PearTap check-in demo">
      <PhoneFrame>
        <div className="flex h-full flex-col">
          <div className="flex h-11 shrink-0 items-center justify-between px-7 pt-1 text-[0.8125rem] font-semibold" aria-hidden="true">
            <span>{now && phoneTime.format(now)}</span>
            <span className="flex h-2.5 w-4 items-center rounded-[3px] border border-ink/80 p-px">
              <span className="h-full w-3/4 rounded-[1px] bg-ink/80" />
            </span>
          </div>
          <div className="px-5 pt-2">
            <p className="text-[1.0625rem] font-extrabold tracking-[-0.02em] text-secondary">PearTap</p>
            <p className="mt-3 min-h-[1.5em] text-[0.625rem] font-bold tracking-[0.08em] text-muted uppercase">
              {now && calendarDate.format(now)}
            </p>
            <p className="mt-1 text-[1.375rem] leading-[1.1] font-extrabold tracking-[-0.02em] text-secondary">A little moment for<br /> yourself.</p>
            <p className="mt-1.5 text-[0.8125rem] text-ink/80">Arthur, how are you today?</p>
            <div className="relative mx-auto mt-6 grid size-[11.875rem] place-items-center rounded-full border border-highlight">
              {!checkedIn && <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full border border-highlight motion-safe:animate-[ping_3s_ease-out_infinite]" />}
              <button
                type="button"
                aria-disabled={checkedIn}
                onClick={checkIn}
                className={`relative flex size-[9.375rem] flex-col items-center justify-center rounded-full shadow-[0_10px_30px_-12px] transition-colors ${checkedIn ? 'bg-primary text-inverse shadow-primary/45 focus-visible:outline-secondary' : 'cursor-pointer bg-inverse text-secondary shadow-primary/45 hover:bg-canvas'}`}
              >
                {checkedIn ? <MaskIcon className="size-7 mask-[url(./assets/peartap/check-in-confirmed.svg)]" /> : <img src={heart} width="28" height="28" alt="" />}
                <span className="mt-1.5 text-[1.1875rem] font-extrabold">{checkedIn ? 'All good' : 'I’m okay'}</span>
                <span className={`text-[0.6875rem] font-medium ${checkedIn ? 'text-inverse/85' : 'text-primary'}`}>
                  {checkedIn ? `Checked in ${confirmationTime}` : 'Tap to check in'}
                </span>
              </button>
            </div>
            <div className="mt-5 min-h-[2.1875rem] text-center">
              {checkedIn ? (
                <p className="text-xs font-medium">You’re all set for today. See you tomorrow evening.</p>
              ) : (
                <>
                  <p className="text-xs font-medium">Your check-in opens at 8:00 PM.</p>
                  <p className="mt-0.5 text-[0.625rem] text-muted">You can still check in early whenever you like.</p>
                </>
              )}
            </div>
            <dl className="mt-4 grid grid-cols-2 rounded-2xl bg-inverse px-4 py-3">
              <div className="border-r border-border pr-1">
                <dt className="text-[0.625rem] text-muted">Your rhythm</dt>
                <dd className="text-[0.8125rem] font-bold text-secondary">Every day</dd>
              </div>
              <div className="pl-3">
                <dt className="text-[0.625rem] text-muted">Reminder</dt>
                <dd className="text-[0.8125rem] font-bold text-secondary">8:00 PM</dd>
              </div>
            </dl>
          </div>
          <div aria-hidden="true" className="mt-auto grid h-[3.8125rem] shrink-0 grid-cols-4 border-t border-border bg-inverse px-1 pt-2">
            {tabs.map(({ name, icon }) => (
              <span key={name} className={`flex flex-col items-center gap-0.5 text-[0.53125rem] ${name === 'Home' ? 'font-bold text-primary' : 'font-medium text-muted'}`}>
                <MaskIcon className={`size-[1.0625rem] ${icon}`} />
                {name}
              </span>
            ))}
          </div>
        </div>
      </PhoneFrame>
      <figcaption className="absolute top-full mt-4 w-full max-w-75 px-1 text-center text-sm text-muted">
        <span hidden={checkedIn}>Try it — tap “I’m okay”</span>
        <span role="status" className="block">
          {checkedIn && <><strong className="font-semibold text-secondary">Checked in · {confirmationTime}</strong><br />Nobody is notified. Your evening stays yours.</>}
        </span>
      </figcaption>
    </figure>
  )
}
