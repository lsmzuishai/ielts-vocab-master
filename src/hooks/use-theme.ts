import { useSyncExternalStore, useCallback } from 'react'

export type ThemeMode = 'light' | 'dark' | 'auto'

function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot() {
  return getSystemTheme()
}

export function useTheme(mode: ThemeMode = 'auto'): {
  theme: 'light' | 'dark'
  resolved: 'light' | 'dark'
  setTheme: (mode: ThemeMode) => void
} {
  const systemTheme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => 'light' as const,
  ) as 'light' | 'dark'
  const resolved: 'light' | 'dark' = mode === 'auto' ? systemTheme : (mode as 'light' | 'dark')

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', resolved)
  }

  const setTheme = useCallback((newMode: ThemeMode) => {
    const resolvedTheme = newMode === 'auto' ? getSystemTheme() : newMode
    document.documentElement.setAttribute('data-theme', resolvedTheme)
  }, [])

  return { theme: resolved, resolved, setTheme }
}
