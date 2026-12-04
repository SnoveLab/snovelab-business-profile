<template>
  <div class="article-container section-pad">
    <div v-if="loading" class="d-flex justify-center py-16">
      <v-progress-circular color="primary" indeterminate />
    </div>
    <NotFound v-else-if="notFound" embedded />
    <v-alert v-else-if="error" type="error" variant="tonal">{{ t('loadError') }}</v-alert>
    <article v-else-if="page">
      <h1 class="page-title mb-8">{{ tr(page.title) }}</h1>
      <div class="prose" v-html="tr(page.content)" />
    </article>
  </div>
</template>

<script setup>
  import { watch } from 'vue'
  import { useDocument } from '@/composables/useContent'
  import { useLocale } from '@/composables/useLocale'
  import { usePageTitle } from '@/composables/usePageTitle'
  import NotFound from './NotFound.vue'

  const props = defineProps({
    pageId: { type: String, required: true },
  })

  const { t, tr } = useLocale()
  const { data: page, loading, notFound, error, load } = useDocument('pages')

  watch(() => props.pageId, id => load(id), { immediate: true })

  usePageTitle(() => (page.value ? tr(page.value.title) : ''))
</script>

<style scoped>
  .article-container {
    max-width: 820px;
    margin: 0 auto;
    padding-left: 16px;
    padding-right: 16px;
  }

  .page-title {
    font-size: clamp(2rem, 5vw, 2.75rem);
    font-weight: 800;
  }
</style>
