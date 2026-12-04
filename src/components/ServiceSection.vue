<template>
  <section :id="section.key" class="service-section section-pad" :class="alt ? 'bg-section' : 'bg-page'">
    <div class="page-container">
      <header v-reveal class="section-head">
        <span class="eyebrow">
          <v-icon :icon="sectionIcon(section)" size="16" />
          {{ String(index + 1).padStart(2, '0') }} · {{ t('services') }}
        </span>
        <h2 class="section-title">{{ tr(section.navLabel) }}</h2>
        <p v-if="tr(section.description)" class="section-lead">{{ tr(section.description) }}</p>
      </header>

      <div class="blocks">
        <article v-for="(item, i) in section.items" :key="i" class="block" :class="{ flip: i % 2 === 1 }">
          <div v-reveal class="block-media">
            <div class="media-frame">
              <img v-if="item.imageUrl" :alt="tr(item.title)" class="media-img" decoding="async" loading="lazy" :src="item.imageUrl">
              <div v-else class="media-empty"><v-icon :icon="sectionIcon(section)" size="56" /></div>
            </div>
          </div>

          <div v-reveal="120" class="block-body">
            <h3 class="block-title">{{ tr(item.title) }}</h3>
            <p v-if="tr(item.text)" class="block-text">{{ tr(item.text) }}</p>

            <ul v-if="features(item).length" class="features">
              <li v-for="(feature, f) in features(item)" :key="f" class="feature">
                <span class="feature-check"><v-icon icon="mdi-check" size="14" /></span>
                <span>{{ feature }}</span>
              </li>
            </ul>

            <v-btn
              v-if="item.buttonUrl && tr(item.buttonText)"
              v-bind="linkProps(item.buttonUrl)"
              append-icon="mdi-arrow-right"
              class="btn-primary block-btn"
              rounded="pill"
              size="large"
            >
              {{ tr(item.buttonText) }}
            </v-btn>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { useLocale } from '@/composables/useLocale'
  import { sectionIcon } from '@/utils/brand'
  import { linkProps } from '@/utils/links'

  defineProps({
    section: { type: Object, required: true },
    index: { type: Number, default: 0 },
    alt: { type: Boolean, default: false },
  })

  const { lang, t, tr } = useLocale()

  const features = item => {
    const list = item.features?.[lang.value]
    return (list?.length ? list : item.features?.id) || []
  }
</script>

<style scoped>
  .service-section {
    scroll-margin-top: 68px;
  }

  .blocks {
    display: grid;
    gap: clamp(56px, 8vw, 96px);
  }

  .block {
    display: grid;
    grid-template-columns: 1fr;
    gap: clamp(24px, 4vw, 64px);
    align-items: center;
  }

  @media (min-width: 960px) {
    .block {
      grid-template-columns: 1.05fr 1fr;
    }

    .block.flip {
      grid-template-columns: 1fr 1.05fr;
    }

    .block.flip .block-media {
      order: 2;
    }
  }

  /* Bingkai gambar dengan cahaya warna tema */
  .block-media {
    position: relative;
  }

  .block-media::before {
    content: '';
    position: absolute;
    inset: 8% 6% -6%;
    z-index: 0;
    border-radius: 32px;
    background: radial-gradient(60% 60% at 50% 50%, color-mix(in srgb, var(--theme-primary) 45%, transparent), transparent 70%);
    filter: blur(40px);
    opacity: 0.55;
  }

  .media-frame {
    position: relative;
    z-index: 1;
    aspect-ratio: 4 / 3;
    border-radius: var(--radius-lg);
    overflow: hidden;
    border: 1px solid var(--border);
    background: var(--theme-background-card);
    box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.55);
  }

  .media-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }

  .block:hover .media-img {
    transform: scale(1.03);
  }

  .media-empty {
    display: grid;
    place-items: center;
    height: 100%;
    color: var(--theme-background-muted-text);
  }

  .block-title {
    margin: 0;
    font-size: clamp(1.5rem, 1.15rem + 1.5vw, 2.125rem);
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }

  .block-text {
    margin: 12px 0 0;
    font-size: clamp(1rem, 0.95rem + 0.3vw, 1.125rem);
    line-height: 1.65;
    color: var(--theme-background-muted-text);
  }

  .features {
    list-style: none;
    margin: 28px 0 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
    gap: 12px 20px;
  }

  .feature {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    line-height: 1.45;
  }

  .feature-check {
    flex-shrink: 0;
    display: inline-grid;
    place-items: center;
    width: 22px;
    height: 22px;
    margin-top: 1px;
    border-radius: 50%;
    background: var(--primary-soft);
    color: var(--theme-primary);
  }

  [data-scheme='dark'] .feature-check {
    color: var(--theme-navbar-active);
  }

  .block-btn {
    margin-top: 32px;
  }

  @media (max-width: 599.98px) {
    .block-btn {
      width: 100%;
    }
  }
</style>
