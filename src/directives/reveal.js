/**
 * v-reveal: elemen muncul perlahan saat masuk layar.
 * Pemakaian: <div v-reveal> atau <div v-reveal="120"> (delay dalam ms).
 */
let observer = null

function getObserver () {
  observer ||= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
  return observer
}

export default {
  mounted (el, binding) {
    if (typeof IntersectionObserver === 'undefined') return
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    getObserver().observe(el)
  },
  unmounted (el) {
    observer?.unobserve(el)
  },
}
