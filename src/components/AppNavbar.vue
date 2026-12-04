<template>
  <v-app-bar class="navbar" :class="{ scrolled }" flat :height="68">
    <div class="page-container nav-inner">
      <router-link :aria-label="brand.name" class="brand" to="/">
        <img v-if="logo" :alt="brand.name" class="brand-logo" :src="logo">
        <span v-else class="brand-text">{{ brand.name }}</span>
      </router-link>

      <nav v-if="mdAndUp" aria-label="Menu utama" class="nav-links">
        <router-link
          v-for="link in links"
          :key="link.to"
          class="nav-link"
          :class="{ active: isActive(link) }"
          :to="link.to"
        >
          {{ link.label }}
        </router-link>

        <v-menu location="bottom end" offset="8">
          <template #activator="{ props: menuProps }">
            <button v-bind="menuProps" class="nav-link" :class="{ active: onResources }" type="button">
              {{ t('resources') }}
              <v-icon icon="mdi-chevron-down" size="18" />
            </button>
          </template>
          <v-list class="nav-menu" density="comfortable" min-width="200">
            <v-list-item v-for="item in resources" :key="item.to" :prepend-icon="item.icon" :title="item.label" :to="item.to" />
          </v-list>
        </v-menu>
      </nav>

      <div class="nav-actions">
        <button
          :aria-label="lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'"
          class="lang-toggle"
          type="button"
          @click="toggleLang"
        >
          <span :class="{ on: lang === 'id' }">ID</span>
          <span :class="{ on: lang === 'en' }">EN</span>
        </button>

        <v-btn
          v-if="lgAndUp && contactUrl"
          class="btn-primary"
          :href="contactUrl"
          prepend-icon="mdi-whatsapp"
          rel="noopener"
          rounded="pill"
          target="_blank"
        >
          {{ t('contact') }}
        </v-btn>

        <button v-if="!mdAndUp" :aria-label="t('menu')" class="menu-btn" type="button" @click="drawer = true">
          <v-icon icon="mdi-menu" />
        </button>
      </div>
    </div>
  </v-app-bar>

  <v-navigation-drawer v-if="!mdAndUp" v-model="drawer" class="drawer" location="right" temporary width="300">
    <div class="drawer-head">
      <img v-if="logo" :alt="brand.name" class="brand-logo" :src="logo">
      <span v-else class="brand-text">{{ brand.name }}</span>
      <button aria-label="Tutup menu" class="menu-btn" type="button" @click="drawer = false">
        <v-icon icon="mdi-close" />
      </button>
    </div>

    <nav class="drawer-links">
      <router-link
        v-for="link in links"
        :key="link.to"
        class="drawer-link"
        :class="{ active: isActive(link) }"
        :to="link.to"
        @click="drawer = false"
      >
        {{ link.label }}
      </router-link>

      <div class="drawer-label">{{ t('resources') }}</div>
      <router-link v-for="item in resources" :key="item.to" class="drawer-link" :to="item.to" @click="drawer = false">
        <v-icon class="mr-3" :icon="item.icon" size="20" />{{ item.label }}
      </router-link>
    </nav>

    <template #append>
      <div class="pa-4">
        <v-btn
          v-if="contactUrl"
          block
          class="btn-primary"
          :href="contactUrl"
          prepend-icon="mdi-whatsapp"
          rel="noopener"
          rounded="pill"
          size="large"
          target="_blank"
        >
          {{ t('chatWhatsApp') }}
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup>
  import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import { useLocale } from '@/composables/useLocale'
  import { useSettings } from '@/composables/useSettings'
  import { logoFor } from '@/utils/brand'
  import { whatsappUrl } from '@/utils/links'

  const route = useRoute()
  const { mdAndUp, lgAndUp } = useDisplay()
  const { settings } = useSettings()
  const { lang, t, tr, toggleLang } = useLocale()

  const drawer = ref(false)
  const scrolled = ref(false)
  const currentHash = ref('')

  const brand = computed(() => settings.value.brand)
  const logo = computed(() => logoFor(brand.value, settings.value.colorScheme?.navbar?.background))
  const contactUrl = computed(() => whatsappUrl(settings.value.contact.whatsappNumber))

  const links = computed(() => [
    { label: t('home'), to: '/#top', hash: '' },
    ...settings.value.sections.map(s => ({ label: tr(s.navLabel), to: `/#${s.key}`, hash: `#${s.key}` })),
  ])

  const resources = computed(() => [
    { label: t('blog'), to: '/blog', icon: 'mdi-post-outline' },
    { label: t('changelog'), to: '/changelog', icon: 'mdi-history' },
  ])

  const onResources = computed(() => route.path.startsWith('/blog') || route.path.startsWith('/changelog'))
  const isActive = link => route.path === '/' && currentHash.value === link.hash

  // Sorot menu sesuai section yang sedang terlihat (scroll spy)
  let frame = 0
  function onScroll () {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      scrolled.value = window.scrollY > 8
      if (route.path !== '/') return
      const line = 68 + window.innerHeight * 0.3
      let hash = ''
      for (const s of settings.value.sections) {
        const el = document.getElementById(s.key)
        if (el && el.getBoundingClientRect().top <= line) hash = `#${s.key}`
      }
      const findUs = document.getElementById('find-us')
      if (findUs && findUs.getBoundingClientRect().top <= line) hash = ''
      currentHash.value = hash
    })
  }

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
  .navbar {
    background-color: color-mix(in srgb, var(--theme-navbar-background) 86%, transparent) !important;
    backdrop-filter: saturate(160%) blur(14px);
    color: var(--theme-navbar-text) !important;
    border-bottom: 1px solid transparent;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .navbar.scrolled {
    border-bottom-color: color-mix(in srgb, var(--theme-navbar-text) 10%, transparent);
    box-shadow: 0 8px 24px -16px rgb(0 0 0 / 0.45);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    gap: 16px;
    height: 100%;
  }

  .brand {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    color: var(--theme-navbar-text);
    text-decoration: none;
  }

  .brand-logo {
    display: block;
    height: 28px;
    width: auto;
    max-width: 160px;
    object-fit: contain;
  }

  .brand-text {
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2px;
    margin-left: auto;
  }

  .nav-link {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 8px 14px;
    border-radius: 999px;
    color: color-mix(in srgb, var(--theme-navbar-text) 82%, transparent);
    font-family: inherit;
    font-size: 0.9375rem;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    background: none;
    border: 0;
    cursor: pointer;
    transition: color 0.15s ease, background-color 0.15s ease;
  }

  .nav-link:hover {
    color: var(--theme-navbar-text);
    background-color: var(--theme-navbar-hover);
  }

  .nav-link.active {
    color: var(--theme-navbar-active);
    background-color: color-mix(in srgb, var(--theme-navbar-active) 12%, transparent);
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-left: auto;
  }

  .nav-links + .nav-actions {
    margin-left: 8px;
  }

  .lang-toggle {
    display: inline-flex;
    padding: 3px;
    border-radius: 999px;
    border: 1px solid color-mix(in srgb, var(--theme-navbar-text) 18%, transparent);
    background: none;
    cursor: pointer;
    font-family: inherit;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1;
  }

  .lang-toggle span {
    padding: 6px 9px;
    border-radius: 999px;
    color: color-mix(in srgb, var(--theme-navbar-text) 65%, transparent);
    transition: all 0.15s ease;
  }

  .lang-toggle span.on {
    background: var(--theme-navbar-active);
    color: var(--theme-navbar-background);
  }

  .menu-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    border: 1px solid color-mix(in srgb, var(--theme-navbar-text) 16%, transparent);
    background: none;
    color: var(--theme-navbar-text);
    cursor: pointer;
  }

  .nav-menu {
    background: var(--theme-background-card) !important;
    color: var(--theme-background-text) !important;
    border: 1px solid var(--border);
  }

  /* Drawer (HP & tablet) */
  .drawer {
    background: var(--theme-navbar-background) !important;
    color: var(--theme-navbar-text) !important;
    border: 0 !important;
  }

  .drawer-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 68px;
    padding: 0 16px 0 20px;
    border-bottom: 1px solid color-mix(in srgb, var(--theme-navbar-text) 10%, transparent);
  }

  .drawer-links {
    display: flex;
    flex-direction: column;
    padding: 12px;
  }

  .drawer-link {
    display: flex;
    align-items: center;
    padding: 12px 14px;
    border-radius: 12px;
    color: var(--theme-navbar-text);
    text-decoration: none;
    font-weight: 500;
  }

  .drawer-link:hover {
    background: var(--theme-navbar-hover);
  }

  .drawer-link.active {
    color: var(--theme-navbar-active);
    background: color-mix(in srgb, var(--theme-navbar-active) 12%, transparent);
  }

  .drawer-label {
    margin: 16px 14px 6px;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: color-mix(in srgb, var(--theme-navbar-text) 55%, transparent);
  }
</style>
