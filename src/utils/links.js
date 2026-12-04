/**
 * Ubah URL dari admin menjadi props untuk v-btn / v-list-item / router-link.
 * - "/blog/abc" atau "/#iot" -> navigasi internal (vue-router)
 * - "https://...", "mailto:", "tel:" -> link eksternal di tab baru
 */
export function linkProps (url) {
  if (!url) return {}
  if (url.startsWith('/') && !url.startsWith('//')) return { to: url }
  if (url.startsWith('#')) return { to: `/${url}` }
  const external = /^https?:\/\//.test(url)
  return external ? { href: url, target: '_blank', rel: 'noopener' } : { href: url }
}

export function whatsappUrl (number, text = '') {
  const digits = String(number || '').replace(/\D/g, '')
  if (!digits) return ''
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
