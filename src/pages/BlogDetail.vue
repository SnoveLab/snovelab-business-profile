<template>
  <div class="read-page">
    <!-- Progres baca -->
    <div class="read-progress" :style="{ transform: `scaleX(${progress})` }" />

    <div v-if="loading" class="read-column pt-12">
      <v-skeleton-loader class="bg-transparent" type="heading, list-item-avatar, image, paragraph, paragraph" />
    </div>

    <div v-else-if="notFound" class="read-column">
      <NotFound embedded />
    </div>

    <div v-else-if="error" class="read-column pt-12">
      <v-alert type="error" variant="tonal">{{ t('loadError') }}</v-alert>
    </div>

    <template v-else-if="post">
      <article class="read-column">
        <router-link class="read-back" to="/blog">
          <v-icon icon="mdi-arrow-left" size="18" />
          {{ t('blog') }}
        </router-link>

        <h1 class="read-title">{{ tr(post.title) }}</h1>
        <p v-if="tr(post.summary)" class="read-subtitle">{{ tr(post.summary) }}</p>

        <div class="read-byline">
          <span class="avatar avatar-md">{{ initials(post.author) }}</span>
          <div class="read-byline-text">
            <span class="read-author">{{ post.author || 'SnoveLab' }}</span>
            <span class="read-meta">
              {{ minutes }} {{ t('minRead') }}
              <span class="dot">·</span>
              {{ formatDate(post.date) }}
            </span>
          </div>
        </div>

        <!-- Bilah aksi -->
        <div class="read-actions">
          <div class="read-actions-tags">
            <router-link
              v-for="tag in (post.tags || []).slice(0, 2)"
              :key="tag"
              class="topic-pill topic-pill-sm"
              :to="{ path: '/blog', query: { tag } }"
            >{{ tag }}</router-link>
          </div>
          <ShareButtons :title="tr(post.title)" @copied="copied = true" />
        </div>

        <figure v-if="post.coverUrl" class="read-cover">
          <img :alt="tr(post.title)" :src="post.coverUrl">
          <figcaption v-if="post.coverCaption">{{ post.coverCaption }}</figcaption>
        </figure>

        <v-alert v-if="!hasLang(post.content)" class="mt-8" density="compact" icon="mdi-translate" type="info" variant="tonal">
          {{ t('onlyInOtherLang') }}
        </v-alert>

        <!-- Konten HTML ditulis admin melalui editor di dashboard -->
        <div class="prose article-body" v-html="tr(post.content)" />

        <div v-if="post.tags?.length" class="read-tags">
          <router-link
            v-for="tag in post.tags"
            :key="tag"
            class="topic-pill"
            :to="{ path: '/blog', query: { tag } }"
          >{{ tag }}</router-link>
        </div>

        <div class="read-actions read-actions-end">
          <button class="read-top" type="button" @click="toTop">
            <v-icon icon="mdi-arrow-up" size="18" />
            {{ t('backToTop') }}
          </button>
          <ShareButtons :title="tr(post.title)" @copied="copied = true" />
        </div>

        <!-- Kartu penulis -->
        <div class="author-card">
          <span class="avatar avatar-lg">{{ initials(post.author) }}</span>
          <div>
            <span class="author-label">{{ t('writtenBy') }}</span>
            <h2 class="author-name">{{ post.author || 'SnoveLab' }}</h2>
            <p class="author-bio">{{ t('authorBio') }}</p>
          </div>
        </div>
      </article>

      <!-- Artikel lainnya -->
      <section v-if="more.length" class="more-section">
        <div class="more-wrap">
          <h2 class="more-title">{{ t('moreFrom') }} {{ brandName }}</h2>
          <div class="more-grid">
            <router-link v-for="item in more" :key="item.id" class="more-card" :to="`/blog/${item.id}`">
              <div class="more-thumb">
                <img v-if="item.coverUrl" :alt="tr(item.title)" loading="lazy" :src="item.coverUrl">
                <v-icon v-else icon="mdi-text-box-outline" size="40" />
              </div>
              <span class="more-author">
                <span class="avatar avatar-xs">{{ initials(item.author) }}</span>
                {{ item.author || 'SnoveLab' }}
              </span>
              <h3 class="more-card-title">{{ tr(item.title) }}</h3>
              <p class="more-card-summary">{{ excerpt(tr(item.summary), tr(item.content), 120) }}</p>
              <span class="more-meta">
                {{ readingMinutes(tr(item.content)) }} {{ t('minRead') }}
                <span class="dot">·</span>
                {{ formatDate(item.date) }}
              </span>
            </router-link>
          </div>
          <router-link class="more-all" to="/blog">{{ t('seeAll') }}</router-link>
        </div>
      </section>
    </template>

    <v-snackbar v-model="copied" location="bottom" :timeout="2000">{{ t('linkCopied') }}</v-snackbar>
  </div>
</template>

<script setup>
  import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import ShareButtons from '@/components/ShareButtons.vue'
  import { useDocument, usePublishedList } from '@/composables/useContent'
  import { useLocale } from '@/composables/useLocale'
  import { usePageTitle } from '@/composables/usePageTitle'
  import { useSettings } from '@/composables/useSettings'
  import { excerpt, initials, readingMinutes } from '@/utils/post'
  import NotFound from './NotFound.vue'

  const route = useRoute()
  const { t, tr, hasLang, formatDate } = useLocale()
  const { data: post, loading, notFound, error, load } = useDocument('posts')
  const { items: allPosts } = usePublishedList('posts')
  const { settings } = useSettings()

  const copied = ref(false)
  const progress = ref(0)

  watch(() => route.params.slug, slug => slug && load(slug), { immediate: true })

  const minutes = computed(() => readingMinutes(tr(post.value?.content)))
  const brandName = computed(() => settings.value?.brand?.name || 'SnoveLab')
  const more = computed(() => allPosts.value.filter(p => p.id !== route.params.slug).slice(0, 4))

  function onScroll () {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
  }

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

  usePageTitle(() => (post.value ? tr(post.value.title) : t('blog')))
</script>

<style scoped>
  .read-page {
    padding-bottom: 0;
  }

  .read-progress {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2000;
    height: 3px;
    background: var(--theme-primary);
    transform-origin: 0 50%;
    transition: transform 0.1s linear;
  }

  .read-column {
    max-width: calc(680px + 2 * var(--gutter));
    margin: 0 auto;
    padding: clamp(28px, 5vw, 56px) var(--gutter) clamp(48px, 7vw, 80px);
  }

  .read-back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.875rem;
    color: var(--theme-background-muted-text);
    text-decoration: none;
  }

  .read-back:hover {
    color: var(--theme-background-text);
  }

  .read-title {
    margin: 24px 0 0;
    font-size: clamp(1.875rem, 1.3rem + 2.6vw, 2.625rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.022em;
    overflow-wrap: break-word;
  }

  .read-subtitle {
    margin: 12px 0 0;
    font-size: clamp(1.125rem, 1rem + 0.5vw, 1.375rem);
    line-height: 1.45;
    color: var(--theme-background-muted-text);
  }

  .read-byline {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 32px;
  }

  .read-byline-text {
    display: grid;
    gap: 2px;
  }

  .read-author {
    font-weight: 500;
  }

  .read-meta {
    font-size: 0.875rem;
    color: var(--theme-background-muted-text);
  }

  .read-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-top: 28px;
    padding: 6px 0;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }

  .read-actions-tags {
    display: flex;
    gap: 6px;
    min-width: 0;
    overflow: hidden;
  }

  .read-cover {
    margin: 40px 0 0;
  }

  .read-cover img {
    width: 100%;
    max-height: 520px;
    object-fit: cover;
    display: block;
  }

  .read-cover figcaption {
    margin-top: 10px;
    font-size: 0.875rem;
    text-align: center;
    color: var(--theme-background-muted-text);
  }

  .read-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 48px;
  }

  .read-actions-end {
    margin-top: 28px;
    border-top: none;
  }

  .read-top {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.875rem;
    color: var(--theme-background-muted-text);
  }

  .read-top:hover {
    color: var(--theme-background-text);
  }

  .author-card {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    margin-top: 48px;
  }

  .author-label {
    font-size: 0.8125rem;
    color: var(--theme-background-muted-text);
  }

  .author-name {
    margin: 2px 0 0;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .author-bio {
    margin: 6px 0 0;
    font-size: 0.9375rem;
    line-height: 1.5;
    color: var(--theme-background-muted-text);
  }

  /* Artikel lainnya */
  .more-section {
    background: var(--theme-background-section);
    border-top: 1px solid var(--border);
    padding: clamp(40px, 6vw, 64px) 0 clamp(48px, 7vw, 80px);
  }

  .more-wrap {
    max-width: calc(680px + 2 * var(--gutter));
    margin: 0 auto;
    padding: 0 var(--gutter);
  }

  .more-title {
    margin: 0 0 28px;
    font-size: 1.375rem;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .more-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
    gap: 32px;
  }

  .more-card {
    display: flex;
    flex-direction: column;
    color: inherit;
    text-decoration: none;
  }

  .more-thumb {
    display: grid;
    place-items: center;
    aspect-ratio: 16 / 9;
    border-radius: 4px;
    overflow: hidden;
    background: var(--theme-background-card);
    color: var(--theme-background-muted-text);
  }

  .more-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .more-author {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
    font-size: 0.8125rem;
  }

  .more-card-title {
    margin: 8px 0 0;
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.012em;
  }

  .more-card:hover .more-card-title {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .more-card-summary {
    margin: 6px 0 0;
    font-size: 0.9375rem;
    line-height: 1.5;
    color: var(--theme-background-muted-text);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .more-meta {
    margin-top: 12px;
    font-size: 0.8125rem;
    color: var(--theme-background-muted-text);
  }

  .more-all {
    display: inline-block;
    margin-top: 40px;
    padding: 9px 18px;
    border: 1px solid var(--border-strong);
    border-radius: 999px;
    font-size: 0.875rem;
    color: inherit;
    text-decoration: none;
    transition: border-color 0.2s ease;
  }

  .more-all:hover {
    border-color: var(--theme-background-text);
  }
</style>
