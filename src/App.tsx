import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import HeroSection from './sections/HeroSection'
import WhyPearTapSection from './sections/WhyPearTapSection'
import HowItWorksSection from './sections/HowItWorksSection'
import VideoDemoSection from './sections/VideoDemoSection'
import SecureVaultSection from './sections/SecureVaultSection'
import StoriesSection from './sections/StoriesSection'
import FaqSection from './sections/FaqSection'
import DownloadSection from './sections/DownloadSection'

export default function App() {
  return (
    <>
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
        <StoriesSection />
        <FaqSection />
        <DownloadSection />
      </main>
      <SiteFooter />
    </>
  )
}
