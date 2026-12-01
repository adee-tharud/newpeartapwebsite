import { useState } from 'react'
import appleDark from '../assets/peartap/apple-dark.svg'
import appleLight from '../assets/peartap/apple-light.svg'
import googleDark from '../assets/peartap/google-play-dark.svg'
import googleLight from '../assets/peartap/google-play-light.svg'
import { appStores, supportEmail } from '../content/site'

const stores = [
  { ...appStores.apple, darkIcon: appleDark, lightIcon: appleLight },
  { ...appStores.google, darkIcon: googleDark, lightIcon: googleLight },
]

export default function StoreBadges({ download = false }: { download?: boolean }) {
  const [unavailableStore, setUnavailableStore] = useState<string | null>(null)
  const badgeStyle = download ? 'bg-inverse text-ink hover:bg-canvas' : 'bg-ink text-inverse hover:bg-secondary'

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {stores.map((store) => {
          const badgeClass = `inline-flex min-h-14 items-center gap-3 rounded-2xl px-4 py-2 text-left transition-colors sm:px-5 ${badgeStyle}`
          const label = `${store.label} ${store.name}`
          const content = (
            <>
              <img src={download ? store.darkIcon : store.lightIcon} width="24" height="24" alt="" className="shrink-0" />
              <span>
                <span className="block text-[0.6875rem] leading-none font-medium opacity-75">{store.label}</span>
                <span className="mt-1 block text-[1.0625rem] leading-none font-semibold">{store.name}</span>
              </span>
            </>
          )
          const href = download ? store.downloadUrl : '#download'

          return href ? (
            <a key={store.name} href={href} className={badgeClass} aria-label={label}>{content}</a>
          ) : (
            <button key={store.name} type="button" className={`cursor-pointer ${badgeClass}`} aria-label={label} onClick={() => setUnavailableStore(store.name)}>
              {content}
            </button>
          )
        })}
      </div>
      {download && (
        <p role="status" className="max-w-[21rem] text-sm text-inverse">
          {unavailableStore && (
            <span className="mt-4 block">For {unavailableStore} availability, contact <a className="font-semibold underline" href={`mailto:${supportEmail}`}>{supportEmail}</a>.</span>
          )}
        </p>
      )}
    </div>
  )
}
