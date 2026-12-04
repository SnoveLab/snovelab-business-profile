import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import { ref } from 'vue'
import { db } from '@/firebase/config'

const toMillis = value => (value?.toMillis ? value.toMillis() : new Date(value || 0).getTime())

/**
 * Mengambil daftar dokumen yang sudah dipublikasikan, terbaru lebih dulu.
 * (Filter published wajib ada karena aturan Firestore hanya mengizinkan
 * publik membaca dokumen published == true.)
 */
export function usePublishedList (collectionName) {
  const items = ref([])
  const loading = ref(true)
  const error = ref(null)

  const load = async () => {
    loading.value = true
    error.value = null
    try {
      const snap = await getDocs(query(collection(db, collectionName), where('published', '==', true)))
      items.value = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .toSorted((a, b) => toMillis(b.date) - toMillis(a.date))
    } catch (error_) {
      console.error(`Gagal memuat ${collectionName}:`, error_)
      error.value = error_
    } finally {
      loading.value = false
    }
  }

  load()
  return { items, loading, error, reload: load }
}

/**
 * Mengambil satu dokumen. notFound = true bila tidak ada atau belum dipublikasikan
 * (aturan Firestore menolak akses ke dokumen yang belum published).
 */
export function useDocument (collectionName) {
  const data = ref(null)
  const loading = ref(true)
  const notFound = ref(false)
  const error = ref(null)

  const load = async id => {
    loading.value = true
    notFound.value = false
    error.value = null
    data.value = null
    try {
      const snap = await getDoc(doc(db, collectionName, id))
      if (snap.exists()) data.value = { id: snap.id, ...snap.data() }
      else notFound.value = true
    } catch (error_) {
      if (error_.code === 'permission-denied') {
        notFound.value = true
      } else {
        console.error(`Gagal memuat ${collectionName}/${id}:`, error_)
        error.value = error_
      }
    } finally {
      loading.value = false
    }
  }

  return { data, loading, notFound, error, load }
}
