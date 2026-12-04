<template>
  <footer class="footer">
    <div class="page-container footer-top">
      <div class="footer-brand">
        <router-link :aria-label="brand.name" to="/">
          <img v-if="logo" :alt="brand.name" class="footer-logo" :src="logo">
          <span v-else class="footer-name">{{ brand.name }}</span>
        </router-link>
        <p class="footer-tagline">{{ tr(brand.tagline) }}</p>
        <div v-if="socials.length" class="footer-socials">
          <a
            v-for="social in socials"
            :key="social.name"
            :aria-label="social.name"
            class="social"
            :href="social.url"
            rel="noopener"
            target="_blank"
            :title="social.name"
          >
            <v-icon :icon="social.icon || 'mdi-link-variant'" size="20" />
          </a>
        </div>
      </div>

      <nav v-for="column in columns" :key="column.title" :aria-label="column.title" class="footer-col">
        <div class="footer-heading">{{ column.title }}</div>
        <ul class="footer-links">
          <li v-for="link in column.links" :key="link.label">
            <a v-if="link.href" class="footer-link" :href="link.href">{{ link.label }}</a>
            <router-link v-else class="footer-link" :to="link.to">{{ link.label }}</router-link>
          </li>
        </ul>
      </nav>
    </div>

    <div class="page-container footer-bottom">
      <span>© {{ year }} {{ brand.name }}. {{ t('rights') }}</span>
      <span class="footer-legal">
        <router-link class="footer-link" to="/privacy">{{ t('privacy') }}</router-link>
        <router-link class="footer-link" to="/terms">{{ t('terms') }}</router-link>
      </span>
    </div>
  </footer>
</template>

<script setup>
  import { computed } from 'vue'
  import { useLocale } from '@/composables/useLocale'
  import { useSettings } from '@/composables/useSettings'
  import { logoFor } from '@/utils/brand'

  const { settings } = useSettings()
  const { t, tr } = useLocale()

  const year = new Date().getFullYear()
  const brand = computed(() => settings.value.brand)
  const logo = computed(() => logoFor(brand.value, settings.value.colorScheme?.navbar?.background))
  const socials = computed(() => settings.value.footer.socialMedia.filter(s => s.enabled && s.url))

  const columns = computed(() => {
    const email = settings.value.contact.email
    return [
      {
        title: t('services'),
        links: settings.value.sections.map(s => ({ label: tr(s.navLabel), to: `/#${s.key}` })),
      },
      {
        title: t('company'),
        links: [
          { label: t('about'), to: '/#top' },
          { label: t('blog'), to: '/blog' },
          { label: t('changelog'), to: '/changelog' },
          ...(email ? [{ label: t('contact'), href: `mailto:${email}` }] : []),
        ],
      },
      {
        title: t('legal'),
        links: [
          { label: t('privacy'), to: '/privacy' },
          { label: t('terms'), to: '/terms' },
        ],
      },
    ]
  })
</script>

<style scoped>
  .footer {
    background-color: var(--theme-navbar-background);
    color: var(--theme-navbar-text);
    border-top: 1px solid color-mix(in srgb, var(--theme-navbar-text) 8%, transparent);
  }

  .footer-top {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px 24px;
    padding-top: clamp(48px, 7vw, 80px);
    padding-bottom: 48px;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }

  @media (min-width: 600px) {
    .footer-top {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 960px) {
    .footer-top {
      grid-template-columns: 2fr repeat(3, 1fr);
    }

    .footer-brand {
      grid-column: auto;
      padding-right: 48px;
    }
  }

  .footer-logo {
    display: block;
    height: 32px;
    width: auto;
    max-width: 200px;
    object-fit: contain;
  }

  .footer-name {
    color: var(--theme-navbar-text);
    font-size: 1.35rem;
    font-weight: 800;
  }

  .footer-tagline {
    margin: 16px 0 0;
    max-width: 380px;
    font-size: 0.9375rem;
    line-height: 1.6;
    color: color-mix(in srgb, var(--theme-navbar-text) 65%, transparent);
  }

  .footer-socials {
    display: flex;
    gap: 8px;
    margin-top: 20px;
  }

  .social {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    border: 1px solid color-mix(in srgb, var(--theme-navbar-text) 14%, transparent);
    color: var(--theme-navbar-text);
    transition: all 0.2s ease;
  }

  .social:hover {
    color: var(--theme-navbar-active);
    border-color: var(--theme-navbar-active);
    transform: translateY(-2px);
  }

  .footer-heading {
    margin-bottom: 14px;
    font-size: 0.8125rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .footer-links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 10px;
  }

  .footer-link {
    color: color-mix(in srgb, var(--theme-navbar-text) 65%, transparent);
    text-decoration: none;
    font-size: 0.9375rem;
    transition: color 0.15s ease;
  }

  .footer-link:hover {
    color: var(--theme-navbar-active);
  }

  .footer-bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    padding-top: 24px;
    padding-bottom: 28px;
    border-top: 1px solid color-mix(in srgb, var(--theme-navbar-text) 10%, transparent);
    font-size: 0.875rem;
    color: color-mix(in srgb, var(--theme-navbar-text) 55%, transparent);
  }

  .footer-legal {
    display: flex;
    gap: 20px;
  }

  /* Ruang untuk tombol WhatsApp melayang di HP */
  @media (max-width: 599.98px) {
    .footer-bottom {
      padding-bottom: 88px;
    }
  }
</style>
