import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import SmoothScroll from './components/SmoothScroll'
import HeroSection from './sections/HeroSection'
import WhyPearTapSection from './sections/WhyPearTapSection'
import HowItWorksSection from './sections/HowItWorksSection'
import VideoDemoSection from './sections/VideoDemoSection'
import SecureVaultSection from './sections/SecureVaultSection'
import CaregiverSection from './sections/CaregiverSection'
import FaqSection from './sections/FaqSection'
import DownloadSection from './sections/DownloadSection'

export default function App() {
  return (
    <>
      <SmoothScroll />
      <a href="#main" className="sr-only z-40 rounded-lg bg-inverse px-4 py-3 font-semibold text-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <WhyPearTapSection />
        <HowItWorksSection />
        <VideoDemoSection />
        <SecureVaultSection />
        <CaregiverSection />
        <FaqSection />
        <DownloadSection />
      </main>
      <SiteFooter />
    </>
  )
}
