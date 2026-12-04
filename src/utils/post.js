// Helper kecil untuk tampilan blog (gaya Medium)

/** Teks polos dari konten HTML */
export function plainText (html = '') {
  return String(html).replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/\s+/g, ' ').trim()
}

/** Perkiraan waktu baca (menit): ±200 kata per menit + 12 detik per gambar */
export function readingMinutes (html = '') {
  const words = plainText(html).split(' ').filter(Boolean).length
  const images = (String(html).match(/<img/gi) || []).length
  return Math.max(1, Math.ceil(words / 200 + images / 5))
}

/** Inisial penulis untuk avatar, mis. "Shafiyyah Novel" -> "SN" */
export function initials (name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean)
  return (parts.length > 1 ? parts[0][0] + parts.at(-1)[0] : (parts[0] || 'S').slice(0, 2)).toUpperCase()
}

/** Ringkasan; bila admin belum mengisi, potong dari konten */
export function excerpt (summary, html, max = 160) {
  if (summary) return summary
  const text = plainText(html)
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')}…` : text
}
