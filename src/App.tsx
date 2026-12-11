import SiteLayout from './components/SiteLayout'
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
      <SiteLayout>
        <HeroSection />
        <WhyPearTapSection />
        <HowItWorksSection />
        <VideoDemoSection />
        <SecureVaultSection />
        <CaregiverSection />
        <FaqSection />
        <DownloadSection />
      </SiteLayout>
    </>
  )
}
