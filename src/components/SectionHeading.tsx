import type { ReactNode } from 'react'

export default function SectionHeading({ id, children, large = false, inverse = false }: {
  id: string
  children: ReactNode
  large?: boolean
  inverse?: boolean
}) {
  const size = large ? 'text-[2.25rem] sm:text-5xl' : 'text-[2rem] sm:text-[2.75rem]'
  const color = inverse ? 'text-inverse' : 'text-secondary'

  return <h2 id={id} className={`${size} ${color} font-extrabold leading-[1.05] tracking-[-0.03em]`}>{children}</h2>
}
