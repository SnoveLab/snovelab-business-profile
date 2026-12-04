<template>
  <div class="share">
    <v-btn
      v-for="item in links"
      :key="item.name"
      :aria-label="item.name"
      class="share-btn"
      density="comfortable"
      :href="item.href"
      icon
      rel="noopener"
      size="small"
      target="_blank"
      variant="text"
    >
      <v-icon :icon="item.icon" size="20" />
      <v-tooltip activator="parent" location="top">{{ item.name }}</v-tooltip>
    </v-btn>
    <v-btn :aria-label="t('copyLink')" class="share-btn" density="comfortable" icon size="small" variant="text" @click="copy">
      <v-icon icon="mdi-link-variant" size="20" />
      <v-tooltip activator="parent" location="top">{{ t('copyLink') }}</v-tooltip>
    </v-btn>
    <v-btn v-if="canShare" :aria-label="t('share')" class="share-btn" density="comfortable" icon size="small" variant="text" @click="nativeShare">
      <v-icon icon="mdi-export-variant" size="20" />
      <v-tooltip activator="parent" location="top">{{ t('share') }}</v-tooltip>
    </v-btn>
  </div>
</template>

<script setup>
  import { computed } from 'vue'
  import { useLocale } from '@/composables/useLocale'

  const props = defineProps({
    title: { type: String, default: '' },
  })
  const emit = defineEmits(['copied'])

  const { t } = useLocale()
  const url = () => window.location.href.split('#')[0]
  const canShare = typeof navigator !== 'undefined' && !!navigator.share

  const links = computed(() => {
    const u = encodeURIComponent(url())
    const text = encodeURIComponent(props.title)
    return [
      { name: 'WhatsApp', icon: 'mdi-whatsapp', href: `https://wa.me/?text=${text}%20${u}` },
      { name: 'LinkedIn', icon: 'mdi-linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
      { name: 'Facebook', icon: 'mdi-facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    ]
  })

  async function copy () {
    try {
      await navigator.clipboard.writeText(url())
      emit('copied')
    } catch {}
  }

  async function nativeShare () {
    try {
      await navigator.share({ title: props.title, url: url() })
    } catch {}
  }
</script>

<style scoped>
  .share {
    display: flex;
    align-items: center;
    flex: 0 0 auto;
    gap: 2px;
  }

  .share-btn {
    color: var(--theme-background-muted-text) !important;
  }

  .share-btn:hover {
    color: var(--theme-background-text) !important;
  }
</style>
