import PageContainer from '../components/PageContainer'

export default function WhyPearTapSection() {
  return (
    <section aria-labelledby="why-title" className="bg-canvas">
      <PageContainer className="py-24 lg:py-32">
        <h2 id="why-title" className="max-w-[22ch] text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] sm:text-[2.75rem] lg:text-[3.25rem]">
          Living alone is freedom. The quiet worry is,{' '}
          <span className="text-primary">if something happened, how long before anyone knew?</span>
        </h2>
        <div className="mt-12 grid gap-8 border-t border-border pt-10 text-lg leading-relaxed text-muted md:grid-cols-2 md:gap-16">
          <p>Daily calls and “just checking” texts help, but they wear on everyone. You feel watched. They feel like they’re nagging.</p>
          <p>PearTap takes the old idea of a dead man’s switch and makes it kind. One tap keeps it quiet, and if you miss one, it gets in touch with the right people.</p>
        </div>
      </PageContainer>
    </section>
  )
}
