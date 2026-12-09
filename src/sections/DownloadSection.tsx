import eveningPhoto from '../assets/peartap/download-evening.webp'
import eveningPhotoMobile from '../assets/peartap/download-evening-mobile.webp'
import BrandMark from '../components/BrandMark'
import PageContainer from '../components/PageContainer'
import { supportEmail } from '../content/site'

export default function DownloadSection() {
  return (
    <section id="download" aria-labelledby="download-title" className="relative isolate overflow-hidden bg-vault text-inverse [&_:focus-visible]:outline-inverse">
      <picture className="pointer-events-none absolute inset-0 -z-20">
        <source media="(max-width: 639px)" srcSet={eveningPhotoMobile} width="701" height="772" />
        <img src={eveningPhoto} alt="" width="1600" height="820" loading="lazy" decoding="async" className="size-full object-cover object-[65%_40%]" />
      </picture>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-vault from-12% via-vault/90 via-48% to-secondary/25 md:bg-linear-to-r md:from-vault md:from-0% md:via-secondary/85 md:via-45% md:to-primary/25" />
      <PageContainer className="pt-44 pb-16 sm:pt-36 sm:pb-20 md:py-24 lg:py-28">
        <div className="w-fit rounded-[1.375rem] ring-2 ring-inverse/30"><BrandMark size="download" /></div>
        <h2 id="download-title" className="mt-6 max-w-[19ch] text-[2.25rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance sm:text-[3rem] lg:text-[3.5rem]">
          PearTap hasn’t launched yet.
        </h2>
        <p className="mt-6 max-w-[36ch] text-lg leading-relaxed">
          When PearTap launches, you’ll find the iOS and Android download links here.
        </p>
        <a className="mt-5 inline-block font-semibold underline" href={`mailto:${supportEmail}`}>Contact the PearTap team</a>
      </PageContainer>
    </section>
  )
}
