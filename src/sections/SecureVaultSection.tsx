import documents from '../assets/peartap/vault-document.svg'
import key from '../assets/peartap/vault-key.svg'
import lock from '../assets/peartap/vault-lock.svg'
import medication from '../assets/peartap/vault-medication.svg'
import sealed from '../assets/peartap/vault-sealed.svg'
import MaskIcon from '../components/MaskIcon'
import PageContainer from '../components/PageContainer'
import SectionHeading from '../components/SectionHeading'

const vaultNotes = [
  { title: 'Spare key and alarm code', recipients: 'Nimali, Ravi', icon: key },
  { title: 'Medications and my GP', recipients: 'Nimali', icon: medication },
  { title: 'Insurance and documents', recipients: 'Ravi', icon: documents },
]

function VaultPreview() {
  return (
    <div className="min-w-0 rounded-[1.75rem] bg-vault-panel p-5 sm:p-7">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold">My vault</h3>
        <span className="flex items-center gap-1.5 rounded-full bg-inverse/10 px-3 py-1 text-xs font-medium text-vault-accent">
          <img src={sealed} alt="" width="12" height="12" />
          Sealed
        </span>
      </div>
      <ul className="mt-5 divide-y divide-inverse/10">
        {vaultNotes.map(({ title, recipients, icon }) => (
          <li key={title} className="flex items-center gap-3 py-[1.125rem]">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-inverse/8">
              <img src={icon} alt="" width="18" height="18" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{title}</p>
              <p className="mt-0.5 text-sm text-inverse/65">For {recipients}</p>
            </div>
            <MaskIcon className="size-4 text-inverse/35 mask-[url(./assets/peartap/vault-row-lock.svg)]" />
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-xl bg-inverse/5 px-4 py-3 text-sm leading-relaxed text-inverse/65">
        Delivered only after: missed check-in → grace period → circle alert, with no reply.
      </p>
    </div>
  )
}

export default function SecureVaultSection() {
  return (
    <section id="vault" aria-labelledby="vault-title" className="bg-vault text-inverse">
      <PageContainer className="grid items-center gap-14 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
        <div className="min-w-0">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-vault-accent">
            <img src={lock} alt="" width="16" height="16" />
            Secure Vault
          </p>
          <SectionHeading id="vault-title" large inverse>The things only you know, there when they’re needed.</SectionHeading>
          <p className="mt-6 text-lg leading-relaxed text-inverse/75">
            Where the spare key is. Which medication you take. Who to call about the cat. Write it once, choose who receives it, and forget about it.
          </p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="border-t border-inverse/15 pt-4">
              <dt className="font-semibold">Encrypted on your phone</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-inverse/65">End-to-end, client-side encryption. Not even PearTap can read your notes.</dd>
            </div>
            <div className="border-t border-inverse/15 pt-4">
              <dt className="font-semibold">Opened only at the very end</dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-inverse/65">Delivered to your chosen recipients only if your full escalation plan triggers.</dd>
            </div>
          </dl>
        </div>
        <VaultPreview />
      </PageContainer>
    </section>
  )
}
