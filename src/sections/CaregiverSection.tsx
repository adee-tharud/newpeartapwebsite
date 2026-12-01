import MaskIcon from '../components/MaskIcon'
import PageContainer from '../components/PageContainer'
import SectionHeading from '../components/SectionHeading'
import { caregiverSteps } from '../content/site'

export default function CaregiverSection() {
  return (
    <section id="caregivers" aria-labelledby="caregivers-title" className="bg-canvas">
      <PageContainer className="grid items-center gap-10 py-20 md:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <SectionHeading id="caregivers-title">How caregivers help.</SectionHeading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            A PearTap caregiver can be a friend, a family member, or anyone you trust to check on you.
          </p>
          <div className="mt-7 flex items-start gap-4 rounded-2xl bg-surface-blue p-5 sm:p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-inverse text-primary">
              <MaskIcon className="size-[1.0625rem] mask-[url(./assets/peartap/app-circle.svg)]" />
            </span>
            <div>
              <h3 className="font-bold text-secondary">When caregivers get an alert</h3>
              <p className="mt-1 leading-relaxed text-muted">
                PearTap alerts caregivers if a check-in is still missing when the grace period ends. The alert shows the last check-in time, so they can call or stop by.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-[1.75rem] border border-border bg-inverse p-6 sm:p-8">
          <h3 className="text-2xl font-bold tracking-tight text-secondary">Join a trusted circle</h3>
          <ol role="list" className="mt-5 divide-y divide-border">
            {caregiverSteps.map((step, index) => (
              <li key={step} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-surface-blue text-sm font-bold text-secondary">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  )
}
