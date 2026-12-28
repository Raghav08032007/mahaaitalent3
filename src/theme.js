import { useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import { THEME as DEFAULT } from './content.js'

const KEY = 'maha-colours'
const PAGE = { pink: '#fdeff5', yellow: '#ffffff' }
const listeners = new Set()

let theme = DEFAULT
try {
  const saved = localStorage.getItem(KEY)
  if (saved in PAGE) theme = saved
} catch { /* storage is off: use the default */ }

function apply() {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', PAGE[theme])
}
apply()

export function setTheme(next) {
  const change = () => {
    theme = next
    apply()
    flushSync(() => listeners.forEach((l) => l()))
    window.dispatchEvent(new Event('themechange')) // recolours the 3D models
  }
  try { localStorage.setItem(KEY, next) } catch { /* the choice lasts for this visit */ }
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // The new colours sweep across the page on the slant (see "Colour switch" in styles.css).
  if (document.startViewTransition && !calm) document.startViewTransition(change)
  else change()
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }
export const useTheme = () => useSyncExternalStore(subscribe, () => theme)
