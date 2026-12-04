<template>
  <div v-if="loading" class="d-flex justify-center align-center" style="min-height: 70vh">
    <v-progress-circular color="primary" indeterminate size="48" />
  </div>

  <template v-else>
    <v-alert v-if="error" class="ma-4" type="error" variant="tonal">{{ t('loadError') }}</v-alert>

    <HeroSection
      :has-services="settings.sections.length > 0"
      :hero="settings.hero"
      :stats="settings.stats"
      :tagline="settings.brand.tagline"
    />
    <ServicesOverview v-if="settings.sections.length" :sections="settings.sections" />
    <ServiceSection
      v-for="(section, i) in settings.sections"
      :key="section.key"
      :alt="i % 2 === 0"
      :index="i"
      :section="section"
    />
    <FindUsSection :alt="settings.sections.length % 2 === 0" :find-us="settings.findUs" />
  </template>
</template>

<script setup>
  import { nextTick, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import FindUsSection from '@/components/FindUsSection.vue'
  import HeroSection from '@/components/HeroSection.vue'
  import ServiceSection from '@/components/ServiceSection.vue'
  import ServicesOverview from '@/components/ServicesOverview.vue'
  import { useLocale } from '@/composables/useLocale'
  import { usePageTitle } from '@/composables/usePageTitle'
  import { useSettings } from '@/composables/useSettings'

  const route = useRoute()
  const { settings, loading, error } = useSettings()
  const { t, tr } = useLocale()

  usePageTitle(() => tr(settings.value.brand.tagline))

  // Saat dibuka langsung dengan /#iot-solutions, section baru ada setelah data dimuat
  watch(loading, async isLoading => {
    if (isLoading || !route.hash || route.hash === '#top') return
    await nextTick()
    const el = document.querySelector(route.hash)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 68, behavior: 'smooth' })
  }, { immediate: true })
</script>
