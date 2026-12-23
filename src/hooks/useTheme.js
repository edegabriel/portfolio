import { useState, useEffect } from 'react'

const THEME_STORAGE_KEY = 'pt-portfolio-theme'
const VALID_THEMES = new Set(['light', 'dark', 'midnight', 'system'])

export function useTheme() {
  const [themeMode, setThemeMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      return VALID_THEMES.has(saved) ? saved : 'light'
    } catch {
      return 'light'
    }
  })

  const [systemPrefersDark, setSystemPrefersDark] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    if (!window.matchMedia) return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => setSystemPrefersDark(event.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const resolvedTheme =
    themeMode === 'system' ? (systemPrefersDark ? 'dark' : 'light') : themeMode

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode)
    } catch {
      // Ignore storage errors (e.g. private browsing)
    }
  }, [themeMode, resolvedTheme])

  return { themeMode, setThemeMode, resolvedTheme }
}
