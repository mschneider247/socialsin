import { useEffect, useState } from 'react'
import { loadShowcase } from './dice/showcase'
import { ShowcaseMonster, preloadMonster } from './dice/ShowcaseMonster'
import type { ShowcaseMonsterData } from './dice/ShowcaseMonster'
import { useReducedMotion } from './lab/useReducedMotion'

/**
 * A random dressed monster from the app, beside the hero's title, so the
 * first screen shows what you'd be training. The prerendered page holds its
 * empty box (sized in App.css, so nothing moves). Once the page is up it
 * picks one from the showcase (index.html preloads it; the D20 and the
 * chains share it), waits for every layer, then fades in blinking.
 */
export default function HeroMonster() {
  const [monster, setMonster] = useState<ShowcaseMonsterData | null>(null)
  const still = useReducedMotion()

  useEffect(() => {
    let cancelled = false
    loadShowcase()
      .then(async ({ monsters }) => {
        if (monsters.length === 0) return
        const pick = monsters[Math.floor(Math.random() * monsters.length)]
        await preloadMonster(pick)
        if (!cancelled) setMonster(pick)
      })
      .catch(() => {
        // No monster; the hero reads fine without one.
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div
      className="hero-monster"
      data-ready={monster ? 'true' : undefined}
      role={monster ? 'img' : undefined}
      aria-label={monster ? `${monster.species}, a Habit Beast monster` : undefined}
      aria-hidden={monster ? undefined : true}
    >
      {monster && <ShowcaseMonster monster={monster} still={still} />}
    </div>
  )
}
