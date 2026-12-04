import { doc, getDoc } from 'firebase/firestore'
import { ref } from 'vue'
import { db } from '@/firebase/config'
import { DEFAULT_COLOR_SCHEME } from './useTheme'

/**
 * Pengaturan landing page dari Firestore: settings/homepage
 * (dikelola dari dashboard admin). Dimuat sekali dan dipakai bersama.
 */
export const DEFAULT_SETTINGS = {
  brand: { name: 'SnoveLab', logoUrl: '', faviconUrl: '', tagline: { id: '', en: '' } },
  colorScheme: DEFAULT_COLOR_SCHEME,
  hero: { title: { id: 'SnoveLab' }, subtitle: {}, buttonText: {}, buttonUrl: '', imageUrl: '', overlayOpacity: 0.6 },
  stats: [],
  sections: [],
  findUs: { title: {}, address: '', phone: '', buttonText: {}, mapsUrl: '' },
  contact: { email: '', whatsappNumber: '', whatsappFab: false },
  footer: { socialMedia: [] },
}

const settings = ref(structuredClone(DEFAULT_SETTINGS))
const loading = ref(true)
const error = ref(null)
let promise = null

function merge (data = {}) {
  const d = DEFAULT_SETTINGS
  return {
    ...d,
    ...data,
    brand: { ...d.brand, ...data.brand },
    colorScheme: data.colorScheme || d.colorScheme,
    hero: { ...d.hero, ...data.hero },
    stats: Array.isArray(data.stats) ? data.stats : [],
    sections: Array.isArray(data.sections) ? data.sections : [],
    findUs: { ...d.findUs, ...data.findUs },
    contact: { ...d.contact, ...data.contact },
    footer: {
      ...d.footer,
      ...data.footer,
      socialMedia: Array.isArray(data.footer?.socialMedia) ? data.footer.socialMedia : [],
    },
  }
}

export function loadSettings () {
  promise ||= (async () => {
    try {
      const snap = await getDoc(doc(db, 'settings', 'homepage'))
      if (snap.exists()) settings.value = merge(snap.data())
      else console.warn('settings/homepage belum ada — jalankan seed di server-snovelab-business')
    } catch (error_) {
      console.error('Gagal memuat settings/homepage:', error_)
      error.value = error_
    } finally {
      loading.value = false
    }
  })()
  return promise
}

export function useSettings () {
  loadSettings()
  return { settings, loading, error }
}
