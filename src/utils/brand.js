import { isLightColor } from '@/composables/useTheme'

/**
 * Pilih logo yang terbaca di atas warna latar tertentu.
 * brand.logoUrl        → logo untuk latar gelap (default)
 * brand.logoOnLightUrl → logo untuk latar terang (opsional)
 */
export function logoFor (brand, background) {
  if (isLightColor(background) && brand.logoOnLightUrl) return brand.logoOnLightUrl
  return brand.logoUrl
}

// Ikon bawaan bila admin belum memilih ikon untuk sebuah layanan
const ICON_HINTS = [
  [/3d|print/i, 'mdi-printer-3d-nozzle-outline'],
  [/iot|sensor|device|otomasi|automation/i, 'mdi-access-point-network'],
  [/web|app|software|dashboard/i, 'mdi-monitor-dashboard'],
  [/desain|design/i, 'mdi-pencil-ruler'],
]

export function sectionIcon (section) {
  if (section.icon) return section.icon.startsWith('mdi-') ? section.icon : `mdi-${section.icon}`
  const text = `${section.key} ${section.navLabel?.id || ''}`
  return ICON_HINTS.find(([re]) => re.test(text))?.[1] || 'mdi-star-four-points-outline'
}
