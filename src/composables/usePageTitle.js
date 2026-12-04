import { watchEffect } from 'vue'
import { useSettings } from './useSettings'

/** Set judul tab browser: "<judul> | SnoveLab" */
export function usePageTitle (getTitle) {
  const { settings } = useSettings()
  watchEffect(() => {
    const brand = settings.value.brand.name || 'SnoveLab'
    const title = getTitle()
    document.title = title ? `${title} | ${brand}` : brand
  })
}
