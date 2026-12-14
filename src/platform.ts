/**
 * The visitor's phone, so each download button can lead with their store.
 * index.html sets <html data-platform> before first paint (the same test as
 * get/): the prerendered hero picks its button in CSS (App.css), and the
 * parts that mount after load (the store bar, the D20 card) read it here.
 * Desktops, and any visit without the script, see both stores.
 */
export type Store = 'ios' | 'android'
export type Platform = Store | 'desktop'

export const STORE_NAME: Record<Store, string> = { ios: 'App Store', android: 'Google Play' }

/** "Get it free …": where a button goes, also its accessible name. */
export const ON_STORE: Record<Store, string> = { ios: 'on the App Store', android: 'on Google Play' }

/** The small link to the other store, for someone on the wrong phone. */
export const OTHER_STORE_ASK: Record<Store, string> = {
  ios: 'On iPhone? Get it on the App Store',
  android: 'On Android? Get it on Google Play',
}

export function currentPlatform(): Platform {
  const platform = document.documentElement.dataset.platform
  return platform === 'ios' || platform === 'android' ? platform : 'desktop'
}

export const otherStore = (store: Store): Store => (store === 'ios' ? 'android' : 'ios')
