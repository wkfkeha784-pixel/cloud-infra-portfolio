export type Theme = 'light' | 'dark'
const key = 'jaradom-portfolio-theme'
export function readTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(key)
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* storage may be disabled */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export function applyTheme(theme: Theme, persist = false) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#191919' : '#ffffff')
  if (persist) {
    try { window.localStorage.setItem(key, theme) } catch { /* theme still applies for this page */ }
  }
}
