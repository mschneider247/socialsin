import { useEffect, useState } from 'react'
import { STORE_ICON } from './icons'
import { ON_STORE, STORE_NAME, currentPlatform } from './platform'
import type { Platform, Store } from './platform'

/**
 * A slim store bar pinned to the bottom of a phone screen (App.css hides it
 * on wider ones). It slides up once the hero's download button has scrolled
 * away and steps aside while "Get the Game" is in view, since that section
 * has its own. It also gives way to an open D20 card. Mounts after load, like
 * the D20, so it can read the visitor's platform directly.
 */
export default function StoreBar({ links }: { links: Record<Store, string> }) {
  const [platform, setPlatform] = useState<Platform | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => setPlatform(currentPlatform()), [])

  useEffect(() => {
    const cta = document.querySelector('.hero-cta')
    const end = document.querySelector('.download-section')
    if (!cta || typeof IntersectionObserver === 'undefined') return
    let pastHero = false
    let atEnd = false
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === cta) pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0
        else atEnd = entry.isIntersecting
      }
      setShown(pastHero && !atEnd)
    })
    observer.observe(cta)
    if (end) observer.observe(end)
    return () => observer.disconnect()
  }, [])

  if (!platform) return null

  const stores: Store[] = platform === 'desktop' ? ['ios', 'android'] : [platform]

  return (
    <aside className="store-bar" data-shown={shown} aria-label="Download Habit Beast">
      <div className="store-bar__text">
        <span className="store-bar__name">Habit Beast</span>
        <span className="store-bar__sub">Free · No ads</span>
      </div>
      <div className="store-bar__links">
        {stores.map((store) => {
          const Icon = STORE_ICON[store]
          return (
            <a
              key={store}
              href={links[store]}
              className="store-bar__btn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Get it free ${ON_STORE[store]}`}
            >
              <Icon size={16} />
              <span>{stores.length > 1 ? STORE_NAME[store] : 'Get it free'}</span>
            </a>
          )
        })}
      </div>
    </aside>
  )
}
