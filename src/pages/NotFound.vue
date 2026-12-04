<template>
  <div class="text-center" :class="embedded ? 'py-12' : 'page-container section-pad'" style="min-height: 40vh">
    <div class="code">404</div>
    <h1 class="text-h4 font-weight-bold mt-2">{{ t('notFound') }}</h1>
    <p class="text-muted mt-3">{{ t('notFoundText') }}</p>
    <v-btn class="btn-primary mt-8" rounded="lg" to="/">{{ t('backHome') }}</v-btn>
  </div>
</template>

<script setup>
  import { useLocale } from '@/composables/useLocale'

  defineProps({
    embedded: { type: Boolean, default: false },
  })

  const { t } = useLocale()
</script>

<style scoped>
  .code {
    font-size: 5rem;
    font-weight: 800;
    color: var(--theme-navbar-active);
    line-height: 1;
  }
</style>
