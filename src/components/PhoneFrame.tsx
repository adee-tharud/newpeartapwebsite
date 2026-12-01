import type { ReactNode } from 'react'

export default function PhoneFrame({ children, video = false }: { children: ReactNode; video?: boolean }) {
  const screen = video ? 'bg-vault' : 'bg-device-screen'

  return (
    <div className="h-[40rem] w-full max-w-[18.75rem] shrink-0 rounded-[3.25rem] bg-ink p-2.5 shadow-[0_40px_80px_-30px] shadow-secondary/45">
      <div className={`relative h-full overflow-hidden rounded-[2.625rem] ${screen}`}>
        <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-1/2 z-10 h-[1.625rem] w-[5.75rem] -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  )
}
