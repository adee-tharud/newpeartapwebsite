import LegalPage from '../components/LegalPage'
import { privacyPolicy } from '../content/privacyPolicy'

export default function PrivacyPolicyPage() {
  return <LegalPage title="PearTap Privacy Policy" {...privacyPolicy} />
}
