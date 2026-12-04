<template>
  <div class="article-container section-pad">
    <h1 class="page-title mb-10">{{ t('changelog') }}</h1>

    <div v-if="loading" class="d-flex justify-center py-16">
      <v-progress-circular color="primary" indeterminate />
    </div>
    <v-alert v-else-if="error" type="error" variant="tonal">{{ t('loadError') }}</v-alert>
    <p v-else-if="!items.length" class="text-muted">{{ t('noChangelog') }}</p>

    <v-timeline v-else align="start" density="compact" side="end" truncate-line="both">
      <v-timeline-item v-for="entry in items" :key="entry.id" dot-color="primary" size="small">
        <div class="mb-12">
          <div class="d-flex align-center flex-wrap ga-2 mb-2">
            <v-chip color="primary" label size="small" variant="flat">v{{ entry.version }}</v-chip>
            <span class="text-body-2 text-muted">{{ formatDate(entry.date) }}</span>
          </div>
          <h2 class="text-h5 font-weight-bold">{{ tr(entry.title) }}</h2>
          <p v-if="tr(entry.summary)" class="text-muted mt-2">{{ tr(entry.summary) }}</p>
          <div class="prose mt-4" v-html="tr(entry.content)" />
        </div>
      </v-timeline-item>
    </v-timeline>
  </div>
</template>

<script setup>
  import { usePublishedList } from '@/composables/useContent'
  import { useLocale } from '@/composables/useLocale'
  import { usePageTitle } from '@/composables/usePageTitle'

  const { t, tr, formatDate } = useLocale()
  const { items, loading, error } = usePublishedList('changelog')

  usePageTitle(() => t('changelog'))
</script>

<style scoped>
  .article-container {
    max-width: 860px;
    margin: 0 auto;
    padding-left: 16px;
    padding-right: 16px;
  }

  .page-title {
    font-size: clamp(2rem, 5vw, 3rem);
    font-weight: 800;
  }
</style>
