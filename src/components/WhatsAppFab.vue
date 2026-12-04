<template>
  <v-btn
    v-if="url"
    :aria-label="t('chatWhatsApp')"
    class="wa-fab"
    color="#25D366"
    :href="url"
    icon="mdi-whatsapp"
    rel="noopener"
    size="large"
    target="_blank"
    :title="t('chatWhatsApp')"
  />
</template>

<script setup>
  import { computed } from 'vue'
  import { useLocale } from '@/composables/useLocale'
  import { useSettings } from '@/composables/useSettings'
  import { whatsappUrl } from '@/utils/links'

  const { settings } = useSettings()
  const { t } = useLocale()

  const url = computed(() => {
    const { whatsappFab, whatsappNumber } = settings.value.contact
    return whatsappFab ? whatsappUrl(whatsappNumber) : ''
  })
</script>

<style scoped>
  .wa-fab {
    position: fixed !important;
    right: 20px;
    bottom: 20px;
    z-index: 1005;
    color: #fff !important;
  }
</style>
