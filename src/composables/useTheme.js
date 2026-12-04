import { useTheme as useVuetifyTheme } from 'vuetify'

/**
 * Menerapkan color scheme dari admin (settings/homepage.colorScheme)
 * ke tema Vuetify dan ke CSS variables (--theme-*).
 * Struktur colorScheme sama dengan proyek Marnov.
 */
export const DEFAULT_COLOR_SCHEME = {
  primary: '#2563EB',
  secondary: '#64748B',
  accent: '#38BDF8',
  navbar: { background: '#0B1120', text: '#F8FAFC', active: '#60A5FA', hover: '#1E293B' },
  button: {
    primaryBackground: '#2563EB',
    primaryText: '#FFFFFF',
    secondaryBackground: '#1E293B',
    secondaryText: '#F8FAFC',
    hover: '#1D4ED8',
  },
  background: { page: '#0F172A', section: '#111827', card: '#1E293B', text: '#F1F5F9', mutedText: '#94A3B8' },
}

function parseHex (color) {
  if (typeof color !== 'string') return null
  let hex = color.trim().replace(/^#/, '')
  if (/^[0-9a-f]{3}$/i.test(hex)) hex = [...hex].map(c => c + c).join('')
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  }
}

const valid = (color, fallback) => (parseHex(color) ? color : fallback)

function luminance (color) {
  const rgb = parseHex(color)
  if (!rgb) return 0
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(v => {
    const c = v / 255
    return c <= 0.040_45 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const contrastColor = color => (luminance(color) > 0.179 ? '#000000' : '#FFFFFF')

/** true bila warna termasuk terang (dipakai untuk memilih logo terang/gelap) */
export const isLightColor = color => luminance(color) > 0.4

export function normalizeColorScheme (scheme = {}) {
  const d = DEFAULT_COLOR_SCHEME
  const group = key => Object.fromEntries(
    Object.keys(d[key]).map(k => [k, valid(scheme?.[key]?.[k], d[key][k])]),
  )
  return {
    primary: valid(scheme?.primary, d.primary),
    secondary: valid(scheme?.secondary, d.secondary),
    accent: valid(scheme?.accent, d.accent),
    navbar: group('navbar'),
    button: group('button'),
    background: group('background'),
  }
}

export function useTheme () {
  const theme = useVuetifyTheme()

  function applyColorScheme (scheme) {
    const c = normalizeColorScheme(scheme)
    const t = theme.themes.value[theme.global.name.value]

    if (t) {
      t.dark = luminance(c.background.page) < 0.3
      Object.assign(t.colors, {
        'primary': c.primary,
        'on-primary': contrastColor(c.primary),
        'secondary': c.secondary,
        'on-secondary': contrastColor(c.secondary),
        'accent': c.accent,
        'background': c.background.page,
        'on-background': c.background.text,
        'surface': c.background.card,
        'on-surface': c.background.text,
      })
    }

    const vars = {
      '--theme-primary': c.primary,
      '--theme-secondary': c.secondary,
      '--theme-accent': c.accent,
      '--theme-navbar-background': c.navbar.background,
      '--theme-navbar-text': c.navbar.text,
      '--theme-navbar-active': c.navbar.active,
      '--theme-navbar-hover': c.navbar.hover,
      '--theme-button-primary-background': c.button.primaryBackground,
      '--theme-button-primary-text': c.button.primaryText,
      '--theme-button-secondary-background': c.button.secondaryBackground,
      '--theme-button-secondary-text': c.button.secondaryText,
      '--theme-button-hover': c.button.hover,
      '--theme-background-page': c.background.page,
      '--theme-background-section': c.background.section,
      '--theme-background-card': c.background.card,
      '--theme-background-text': c.background.text,
      '--theme-background-muted-text': c.background.mutedText,
      // Turunan, supaya komponen tidak perlu menghitung sendiri
      '--theme-on-primary': contrastColor(c.primary),
      '--theme-scheme': luminance(c.background.page) < 0.3 ? 'dark' : 'light',
    }
    const root = document.documentElement
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v)
    root.style.colorScheme = vars['--theme-scheme']
    root.dataset.scheme = vars['--theme-scheme']
  }

  return { applyColorScheme }
}
