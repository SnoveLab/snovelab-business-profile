import { computed, ref, watch } from 'vue'
import strings from '@/i18n/strings'

/**
 * Bahasa situs (id/en).
 * Konten dari Firestore disimpan sebagai { id: '...', en: '...' };
 * tr() mengambil bahasa aktif dan jatuh ke Bahasa Indonesia bila terjemahan kosong.
 */
const STORAGE_KEY = 'snovelab:lang'
const LANGS = ['id', 'en']

function initialLang () {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGS.includes(saved)) return saved
  } catch {}
  return 'id'
}

const lang = ref(initialLang())

watch(lang, value => {
  document.documentElement.lang = value
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {}
}, { immediate: true })

export function useLocale () {
  const tr = field => {
    if (field == null) return ''
    if (typeof field === 'string') return field
    return field[lang.value] || field.id || field.en || ''
  }

  /** true bila field punya isi di bahasa aktif */
  const hasLang = field => !!(field && typeof field === 'object' && field[lang.value])

  const t = key => strings[lang.value]?.[key] ?? strings.id[key] ?? key

  const formatDate = value => {
    const date = value?.toDate ? value.toDate() : (value ? new Date(value) : null)
    if (!date || Number.isNaN(date.getTime())) return ''
    return date.toLocaleDateString(lang.value === 'id' ? 'id-ID' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  const toggleLang = () => {
    lang.value = lang.value === 'id' ? 'en' : 'id'
  }

  return { lang, langs: LANGS, tr, hasLang, t, formatDate, toggleLang, otherLang: computed(() => (lang.value === 'id' ? 'en' : 'id')) }
}
