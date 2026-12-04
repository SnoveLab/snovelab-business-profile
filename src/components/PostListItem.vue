<template>
  <article class="feed-item">
    <div class="feed-author">
      <span class="avatar avatar-sm">{{ initials(post.author) }}</span>
      <span class="feed-author-name">{{ post.author || 'SnoveLab' }}</span>
    </div>

    <router-link class="feed-link" :to="`/blog/${post.id}`">
      <div class="feed-text">
        <h2 class="feed-title">{{ tr(post.title) }}</h2>
        <p class="feed-summary">{{ summary }}</p>
      </div>
      <div v-if="post.coverUrl" class="feed-thumb">
        <img :alt="tr(post.title)" loading="lazy" :src="post.coverUrl">
      </div>
    </router-link>

    <div class="feed-meta">
      <span>{{ formatDate(post.date) }}</span>
      <span class="dot">·</span>
      <span>{{ readingMinutes(tr(post.content)) }} {{ t('minRead') }}</span>
      <router-link
        v-if="post.tags?.length"
        class="topic-pill topic-pill-sm"
        :to="{ path: '/blog', query: { tag: post.tags[0] } }"
      >{{ post.tags[0] }}</router-link>
    </div>
  </article>
</template>

<script setup>
  import { computed } from 'vue'
  import { useLocale } from '@/composables/useLocale'
  import { excerpt, initials, readingMinutes } from '@/utils/post'

  const props = defineProps({
    post: { type: Object, required: true },
  })

  const { t, tr, formatDate } = useLocale()
  const summary = computed(() => excerpt(tr(props.post.summary), tr(props.post.content)))
</script>

<style scoped>
  .feed-item {
    padding: 28px 0;
    border-bottom: 1px solid var(--border);
  }

  .feed-author {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8125rem;
    font-weight: 500;
  }

  .feed-link {
    display: flex;
    align-items: flex-start;
    gap: clamp(16px, 4vw, 48px);
    margin-top: 10px;
    color: inherit;
    text-decoration: none;
  }

  .feed-text {
    flex: 1;
    min-width: 0;
  }

  .feed-title {
    margin: 0;
    font-size: clamp(1.0625rem, 0.9rem + 0.8vw, 1.5rem);
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.016em;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .feed-summary {
    margin: 8px 0 0;
    font-size: 0.9375rem;
    line-height: 1.5;
    color: var(--theme-background-muted-text);
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .feed-link:hover .feed-title {
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
  }

  .feed-thumb {
    flex: 0 0 auto;
    width: 160px;
    aspect-ratio: 3 / 2;
    border-radius: 4px;
    overflow: hidden;
    background: var(--theme-background-card);
  }

  .feed-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .feed-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 14px;
    font-size: 0.8125rem;
    color: var(--theme-background-muted-text);
  }

  .feed-meta .topic-pill {
    margin-left: 6px;
  }

  /* HP: thumbnail kecil, ringkasan disembunyikan seperti di Medium */
  @media (max-width: 599px) {
    .feed-item {
      padding: 22px 0;
    }

    .feed-thumb {
      width: 88px;
      aspect-ratio: 1;
    }

    .feed-summary {
      display: none;
    }
  }
</style>
