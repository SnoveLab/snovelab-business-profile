<template>
  <v-app>
    <AppNavbar />

    <v-main>
      <router-view />
    </v-main>

    <AppFooter />

    <WhatsAppFab />
  </v-app>
</template>

<script setup>
  import { watch } from 'vue'
  import AppFooter from '@/components/AppFooter.vue'
  import AppNavbar from '@/components/AppNavbar.vue'
  import WhatsAppFab from '@/components/WhatsAppFab.vue'
  import { useSettings } from '@/composables/useSettings'
  import { useTheme } from '@/composables/useTheme'

  const { settings } = useSettings()
  const { applyColorScheme } = useTheme()

  watch(() => settings.value.colorScheme, scheme => applyColorScheme(scheme), { immediate: true, deep: true })

  // Favicon dari admin
  watch(() => settings.value.brand.faviconUrl, url => {
    if (url) document.querySelector('#favicon')?.setAttribute('href', url)
  }, { immediate: true })
</script>
