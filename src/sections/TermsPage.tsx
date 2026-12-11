import LegalPage from '../components/LegalPage'
import { terms } from '../content/terms'

export default function TermsPage() {
  return <LegalPage title="PearTap Terms and Conditions" {...terms} />
}
