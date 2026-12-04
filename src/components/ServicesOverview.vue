<template>
  <section id="services" class="section-pad">
    <div class="page-container">
      <header v-reveal class="section-head center">
        <span class="eyebrow">{{ t('servicesEyebrow') }}</span>
        <h2 class="section-title">{{ t('servicesTitle') }}</h2>
        <p class="section-lead">{{ t('servicesLead') }}</p>
      </header>

      <div class="service-grid">
        <router-link
          v-for="(section, i) in sections"
          :key="section.key"
          v-reveal="i * 90"
          class="service-card surface-card"
          :to="`/#${section.key}`"
        >
          <span class="service-icon">
            <v-icon :icon="sectionIcon(section)" size="28" />
          </span>
          <h3 class="service-name">{{ tr(section.navLabel) }}</h3>
          <p class="service-desc">{{ description(section) }}</p>
          <ul v-if="highlights(section).length" class="service-points">
            <li v-for="point in highlights(section)" :key="point">{{ point }}</li>
          </ul>
          <span class="service-more">
            {{ t('learnMore') }}
            <v-icon icon="mdi-arrow-right" size="18" />
          </span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { useLocale } from '@/composables/useLocale'
  import { sectionIcon } from '@/utils/brand'

  defineProps({
    sections: { type: Array, default: () => [] },
  })

  const { t, tr } = useLocale()

  // Deskripsi layanan; bila admin belum mengisi, pakai teks blok pertama
  const description = section => tr(section.description) || tr(section.items?.[0]?.text)

  // Judul tiap blok sebagai poin singkat
  const highlights = section => (section.items || []).map(item => tr(item.title)).filter(Boolean).slice(0, 3)
</script>

<style scoped>
  .service-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
    gap: clamp(16px, 2.5vw, 24px);
  }

  .service-card {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: clamp(24px, 3vw, 32px);
    color: inherit;
    text-decoration: none;
    overflow: hidden;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .service-card::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 3px;
    background: linear-gradient(90deg, var(--theme-primary), var(--theme-accent));
    opacity: 0;
    transition: opacity 0.25s ease;
  }

  .service-card:hover {
    transform: translateY(-4px);
    border-color: color-mix(in srgb, var(--theme-primary) 45%, transparent);
    box-shadow: 0 24px 48px -24px color-mix(in srgb, var(--theme-primary) 55%, transparent);
  }

  .service-card:hover::before {
    opacity: 1;
  }

  .service-icon {
    display: inline-grid;
    place-items: center;
    width: 56px;
    height: 56px;
    border-radius: 16px;
    background: var(--primary-soft);
    color: var(--theme-primary);
  }

  [data-scheme='dark'] .service-icon {
    color: var(--theme-navbar-active);
  }

  .service-name {
    margin: 20px 0 0;
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  .service-desc {
    margin: 8px 0 0;
    line-height: 1.6;
    color: var(--theme-background-muted-text);
  }

  .service-points {
    list-style: none;
    margin: 18px 0 0;
    padding: 18px 0 0;
    border-top: 1px solid var(--border);
    display: grid;
    gap: 8px;
    font-size: 0.9375rem;
  }

  .service-points li {
    position: relative;
    padding-left: 18px;
  }

  .service-points li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.6em;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--theme-accent);
  }

  .service-more {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: auto;
    padding-top: 22px;
    font-weight: 600;
    color: var(--theme-primary);
  }

  [data-scheme='dark'] .service-more {
    color: var(--theme-navbar-active);
  }

  .service-card:hover .service-more :deep(.v-icon) {
    transform: translateX(3px);
  }

  .service-more :deep(.v-icon) {
    transition: transform 0.2s ease;
  }
</style>
