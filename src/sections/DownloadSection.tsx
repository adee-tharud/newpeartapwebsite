import BrandMark from '../components/BrandMark'
import PageContainer from '../components/PageContainer'
import StoreBadges from '../components/StoreBadges'

export default function DownloadSection() {
  return (
    <section id="download" aria-labelledby="download-title" className="bg-primary text-inverse [&_:focus-visible]:outline-inverse">
      <PageContainer className="flex flex-col items-start gap-10 py-24 md:flex-row md:items-center md:justify-between lg:py-28">
        <div className="min-w-0">
          <div className="w-fit rounded-[1.375rem] ring-4 ring-inverse/25"><BrandMark size="download" /></div>
          <h2 id="download-title" className="mt-8 max-w-[16ch] text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-[3.5rem]">
            Tonight, tap once. Then get on with your evening.
          </h2>
        </div>
        <div className="md:shrink-0"><StoreBadges download /></div>
      </PageContainer>
    </section>
  )
}
