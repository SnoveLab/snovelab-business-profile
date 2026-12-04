<template>
  <div class="blog-page">
    <div class="blog-wrap">
      <!-- Kolom utama: feed artikel -->
      <main class="blog-main">
        <header class="blog-head">
          <h1 class="blog-title">{{ t('blog') }}</h1>
          <p class="blog-lead">{{ t('blogLead') }}</p>
          <!-- Pencarian untuk HP/tablet (di laptop ada di sidebar) -->
          <v-text-field
            v-model="search"
            class="side-search mobile-search"
            clearable
            density="comfortable"
            flat
            hide-details
            :placeholder="t('searchPosts')"
            prepend-inner-icon="mdi-magnify"
            rounded="pill"
            variant="solo-filled"
          />
        </header>

        <!-- Tab topik, bisa digeser di HP -->
        <nav v-if="tags.length" class="topic-tabs" aria-label="Topik">
          <router-link
            class="topic-tab"
            :class="{ active: !activeTag }"
            :to="{ path: '/blog', query: search ? { q: search } : {} }"
          >{{ t('allPosts') }}</router-link>
          <router-link
            v-for="tag in tags"
            :key="tag.name"
            class="topic-tab"
            :class="{ active: activeTag === tag.name }"
            :to="{ path: '/blog', query: { tag: tag.name } }"
          >{{ tag.name }}</router-link>
        </nav>

        <div v-if="loading" class="feed-skeleton">
          <v-skeleton-loader v-for="n in 3" :key="n" class="bg-transparent" type="list-item-avatar, heading, paragraph" />
        </div>
        <v-alert v-else-if="error" class="mt-8" type="error" variant="tonal">{{ t('loadError') }}</v-alert>
        <p v-else-if="!items.length" class="feed-empty">{{ t('noPosts') }}</p>
        <p v-else-if="!filtered.length" class="feed-empty">{{ t('noResults') }}</p>

        <div v-else class="feed">
          <PostListItem v-for="post in filtered" :key="post.id" :post="post" />
        </div>
      </main>

      <!-- Sidebar (laptop) -->
      <aside class="blog-side">
        <div class="side-sticky">
          <v-text-field
            v-model="search"
            class="side-search"
            clearable
            density="comfortable"
            hide-details
            :placeholder="t('searchPosts')"
            prepend-inner-icon="mdi-magnify"
            rounded="pill"
            variant="solo-filled"
            flat
          />

          <section v-if="latest.length" class="side-block">
            <h3 class="side-title">{{ t('latest') }}</h3>
            <router-link v-for="post in latest" :key="post.id" class="side-post" :to="`/blog/${post.id}`">
              <span class="side-post-author">
                <span class="avatar avatar-xs">{{ initials(post.author) }}</span>
                {{ post.author || 'SnoveLab' }}
              </span>
              <span class="side-post-title">{{ tr(post.title) }}</span>
              <span class="side-post-date">{{ formatDate(post.date) }}</span>
            </router-link>
          </section>

          <section v-if="tags.length" class="side-block">
            <h3 class="side-title">{{ t('topics') }}</h3>
            <div class="side-tags">
              <router-link
                v-for="tag in tags"
                :key="tag.name"
                class="topic-pill"
                :class="{ active: activeTag === tag.name }"
                :to="{ path: '/blog', query: { tag: tag.name } }"
              >{{ tag.name }}</router-link>
            </div>
          </section>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
  import { computed, ref, watch } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import PostListItem from '@/components/PostListItem.vue'
  import { usePublishedList } from '@/composables/useContent'
  import { useLocale } from '@/composables/useLocale'
  import { usePageTitle } from '@/composables/usePageTitle'
  import { initials, plainText } from '@/utils/post'

  const route = useRoute()
  const router = useRouter()
  const { t, tr, formatDate } = useLocale()
  const { items, loading, error } = usePublishedList('posts')

  const activeTag = computed(() => route.query.tag || '')
  const search = ref(route.query.q || '')

  // Simpan kata kunci di URL agar bisa dibagikan
  watch(search, q => {
    const query = { ...route.query }
    if (q) query.q = q
    else delete query.q
    router.replace({ query })
  })

  // Tag diurutkan dari yang paling sering dipakai
  const tags = computed(() => {
    const count = new Map()
    for (const post of items.value) for (const tag of post.tags || []) count.set(tag, (count.get(tag) || 0) + 1)
    return [...count].map(([name, total]) => ({ name, total })).toSorted((a, b) => b.total - a.total || a.name.localeCompare(b.name))
  })

  const filtered = computed(() => {
    const q = (search.value || '').toLowerCase().trim()
    return items.value.filter(post => {
      if (activeTag.value && !(post.tags || []).includes(activeTag.value)) return false
      if (!q) return true
      const haystack = [tr(post.title), tr(post.summary), (post.tags || []).join(' '), plainText(tr(post.content))].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  })

  const latest = computed(() => items.value.slice(0, 3))

  usePageTitle(() => (activeTag.value ? `${activeTag.value} · ${t('blog')}` : t('blog')))
</script>

<style scoped>
  .blog-page {
    padding: clamp(32px, 6vw, 64px) 0 clamp(56px, 8vw, 96px);
  }

  .blog-wrap {
    max-width: 1192px;
    margin: 0 auto;
    padding: 0 var(--gutter);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;
  }

  @media (min-width: 1024px) {
    .blog-wrap {
      grid-template-columns: minmax(0, 1fr) 320px;
      gap: clamp(48px, 6vw, 96px);
    }
  }

  .blog-main {
    width: 100%;
    max-width: 728px;
    margin: 0 auto;
  }

  .blog-title {
    margin: 0;
    font-size: clamp(2.25rem, 1.6rem + 3vw, 3.5rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .blog-lead {
    margin: 12px 0 0;
    max-width: 560px;
    font-size: 1.0625rem;
    line-height: 1.6;
    color: var(--theme-background-muted-text);
  }

  /* Tab topik bergaris bawah ala Medium */
  .topic-tabs {
    display: flex;
    gap: 28px;
    margin-top: 32px;
    border-bottom: 1px solid var(--border);
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);
    mask-image: linear-gradient(90deg, #000 85%, transparent);
  }

  .topic-tabs::-webkit-scrollbar {
    display: none;
  }

  .topic-tab {
    flex: 0 0 auto;
    padding: 14px 0 15px;
    margin-bottom: -1px;
    font-size: 0.875rem;
    color: var(--theme-background-muted-text);
    text-decoration: none;
    white-space: nowrap;
    border-bottom: 1px solid transparent;
    transition: color 0.2s ease;
  }

  .topic-tab:hover {
    color: var(--theme-background-text);
  }

  .topic-tab.active {
    color: var(--theme-background-text);
    border-bottom-color: var(--theme-background-text);
  }

  .feed-empty {
    padding: 48px 0;
    color: var(--theme-background-muted-text);
  }

  .feed-skeleton {
    margin-top: 16px;
  }

  /* Sidebar */
  .blog-side {
    display: none;
    border-left: 1px solid var(--border);
    padding-left: clamp(32px, 3vw, 40px);
  }

  @media (min-width: 1024px) {
    .blog-side {
      display: block;
    }
  }

  .side-sticky {
    position: sticky;
    top: 96px;
  }

  .side-search :deep(.v-field) {
    background: var(--theme-background-card) !important;
    color: var(--theme-background-text);
  }

  .mobile-search {
    margin-top: 24px;
  }

  @media (min-width: 1024px) {
    .mobile-search {
      display: none;
    }
  }

  .side-block {
    margin-top: 40px;
  }

  .side-title {
    margin: 0 0 18px;
    font-size: 1rem;
    font-weight: 600;
  }

  .side-post {
    display: grid;
    gap: 6px;
    margin-bottom: 22px;
    color: inherit;
    text-decoration: none;
  }

  .side-post-author {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8125rem;
  }

  .side-post-title {
    font-weight: 700;
    line-height: 1.35;
  }

  .side-post:hover .side-post-title {
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .side-post-date {
    font-size: 0.8125rem;
    color: var(--theme-background-muted-text);
  }

  .side-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
</style>
