<template>
  <section id="top" class="hero" :class="{ 'has-stats': stats.length }">
    <div class="hero-media">
      <img v-if="hero.imageUrl" alt="" class="hero-img" fetchpriority="high" :src="hero.imageUrl">
      <div class="hero-shade" :style="{ '--shade': hero.overlayOpacity ?? 0.6 }" />
    </div>

    <div class="page-container hero-content">
      <div class="hero-copy">
        <div v-if="tags.length" v-reveal class="hero-tags">
          <span v-for="tag in tags" :key="tag" class="hero-tag">{{ tag }}</span>
        </div>

        <h1 v-reveal="80" class="hero-title">{{ tr(hero.title) }}</h1>

        <p v-if="lead" v-reveal="160" class="hero-lead">{{ lead }}</p>

        <div v-reveal="240" class="hero-actions">
          <v-btn
            v-if="hero.buttonUrl && tr(hero.buttonText)"
            v-bind="linkProps(hero.buttonUrl)"
            class="btn-primary"
            prepend-icon="mdi-map-marker-outline"
            rounded="pill"
            size="x-large"
          >
            {{ tr(hero.buttonText) }}
          </v-btn>
          <v-btn
            v-if="hasServices"
            append-icon="mdi-arrow-down"
            class="hero-ghost"
            rounded="pill"
            size="x-large"
            to="/#services"
            variant="outlined"
          >
            {{ t('exploreServices') }}
          </v-btn>
        </div>
      </div>
    </div>
  </section>

  <div v-if="stats.length" class="page-container stats-wrap">
    <dl v-reveal="120" class="stats surface-card">
      <div v-for="(stat, i) in stats" :key="i" class="stat">
        <dt class="stat-value">{{ stat.value }}</dt>
        <dd class="stat-label">{{ tr(stat.label) }}</dd>
      </div>
    </dl>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import { useLocale } from '@/composables/useLocale'
  import { linkProps } from '@/utils/links'

  const props = defineProps({
    hero: { type: Object, required: true },
    stats: { type: Array, default: () => [] },
    tagline: { type: Object, default: () => ({}) },
    hasServices: { type: Boolean, default: false },
  })

  const { t, tr } = useLocale()

  // Subjudul "3D Printing - IoT Design - Web Design" ditampilkan sebagai label-label kecil
  const tags = computed(() => {
    const text = tr(props.hero.subtitle)
    const parts = text.split(/\s+[-–|•·]\s+/).map(s => s.trim()).filter(Boolean)
    return parts.length > 1 ? parts : []
  })

  // Bila subjudul bukan daftar, tampilkan sebagai paragraf; jika daftar, pakai tagline brand
  const lead = computed(() => (tags.value.length ? tr(props.tagline) : tr(props.hero.subtitle)))
</script>

<style scoped>
  .hero {
    position: relative;
    display: flex;
    align-items: center;
    min-height: min(calc(100svh - 68px), 780px);
    color: #fff;
    background: #0b1530;
    overflow: hidden;
    isolation: isolate;
  }

  .hero.has-stats {
    padding-bottom: 72px;
  }

  .hero-media {
    position: absolute;
    inset: 0;
    z-index: -1;
  }

  .hero-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    animation: hero-zoom 18s ease-out both;
  }

  /* Gradasi: gelap di sisi teks, lebih terang di sisi gambar, lalu menyatu ke latar halaman */
  .hero-shade {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(180deg, transparent 55%, var(--theme-background-page) 100%),
      linear-gradient(100deg,
        rgb(0 0 0 / calc(var(--shade) + 0.15)) 0%,
        rgb(0 0 0 / var(--shade)) 45%,
        rgb(0 0 0 / calc(var(--shade) * 0.45)) 100%);
  }

  .hero-content {
    padding-top: clamp(64px, 12vw, 128px);
    padding-bottom: clamp(48px, 8vw, 96px);
  }

  .hero-copy {
    max-width: 720px;
  }

  .hero-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 22px;
  }

  .hero-tag {
    padding: 6px 14px;
    border-radius: 999px;
    border: 1px solid rgb(255 255 255 / 0.22);
    background: rgb(255 255 255 / 0.08);
    backdrop-filter: blur(8px);
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0.01em;
  }

  .hero-title {
    margin: 0;
    font-size: clamp(2.4rem, 1.4rem + 5vw, 4.5rem);
    font-weight: 800;
    line-height: 1.04;
    letter-spacing: -0.035em;
    text-wrap: balance;
  }

  .hero-lead {
    margin: 22px 0 0;
    max-width: 580px;
    font-size: clamp(1.05rem, 1rem + 0.45vw, 1.25rem);
    line-height: 1.6;
    color: rgb(255 255 255 / 0.82);
    text-wrap: pretty;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 36px;
  }

  .hero-ghost {
    color: #fff !important;
    border-color: rgb(255 255 255 / 0.4) !important;
    background: rgb(255 255 255 / 0.06);
    backdrop-filter: blur(8px);
    font-weight: 600;
  }

  .hero-ghost:hover {
    background: rgb(255 255 255 / 0.14);
  }

  /* Statistik menempel di bawah hero */
  .stats-wrap {
    position: relative;
    z-index: 2;
    margin-top: -72px;
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
    margin: 0;
    padding: 8px;
  }

  .stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 22px 16px;
    text-align: center;
  }

  .stat + .stat {
    border-left: 1px solid var(--border);
  }

  .stat-value {
    font-size: clamp(2rem, 1.6rem + 1.6vw, 2.75rem);
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.03em;
    color: var(--theme-navbar-active);
  }

  [data-scheme='light'] .stat-value {
    color: var(--theme-primary);
  }

  .stat-label {
    margin: 0;
    font-size: 0.9375rem;
    color: var(--theme-background-muted-text);
  }

  /* HP: hero lebih ringkas, tombol penuh, statistik berjajar rapat */
  @media (max-width: 599.98px) {
    .hero {
      min-height: auto;
    }

    .hero-actions :deep(.v-btn) {
      width: 100%;
    }

    .stat {
      flex-direction: row;
      justify-content: flex-start;
      gap: 16px;
      padding: 16px;
      text-align: left;
    }

    .stat-value {
      min-width: 84px;
    }

    .stat + .stat {
      border-left: 0;
      border-top: 1px solid var(--border);
    }
  }

  @keyframes hero-zoom {
    from { transform: scale(1.08); }
    to { transform: scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    .hero-img { animation: none; }
  }
</style>
