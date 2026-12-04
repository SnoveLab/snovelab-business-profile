<template>
  <section id="find-us" class="section-pad" :class="alt ? 'bg-section' : 'bg-page'">
    <div class="page-container">
      <div v-reveal class="find surface-card">
        <div class="find-info">
          <span class="eyebrow">
            <v-icon icon="mdi-map-marker-outline" size="16" />
            {{ t('findUsEyebrow') }}
          </span>
          <h2 class="section-title">{{ tr(findUs.title) }}</h2>

          <dl class="find-list">
            <div v-if="findUs.address" class="find-row">
              <dt class="find-icon"><v-icon icon="mdi-map-marker-radius-outline" size="20" /></dt>
              <dd>
                <div class="find-label">{{ t('address') }}</div>
                <div>{{ findUs.address }}</div>
              </dd>
            </div>
            <div v-if="findUs.phone" class="find-row">
              <dt class="find-icon"><v-icon icon="mdi-phone-outline" size="20" /></dt>
              <dd>
                <div class="find-label">{{ t('phone') }}</div>
                <a class="find-link" :href="`tel:${phoneDigits}`">{{ findUs.phone }}</a>
              </dd>
            </div>
            <div v-if="email" class="find-row">
              <dt class="find-icon"><v-icon icon="mdi-email-outline" size="20" /></dt>
              <dd>
                <div class="find-label">Email</div>
                <a class="find-link" :href="`mailto:${email}`">{{ email }}</a>
              </dd>
            </div>
          </dl>

          <div class="find-actions">
            <v-btn
              v-if="findUs.mapsUrl"
              v-bind="linkProps(findUs.mapsUrl)"
              class="btn-primary"
              prepend-icon="mdi-google-maps"
              rounded="pill"
              size="large"
            >
              {{ mapsLabel }}
            </v-btn>
            <v-btn
              v-if="waUrl"
              class="find-ghost"
              :href="waUrl"
              prepend-icon="mdi-whatsapp"
              rel="noopener"
              rounded="pill"
              size="large"
              target="_blank"
              variant="outlined"
            >
              WhatsApp
            </v-btn>
          </div>
        </div>

        <div v-if="mapSrc" class="find-map">
          <!-- Tampil bila peta gagal dimuat (offline / diblokir) -->
          <a class="map-fallback" v-bind="linkProps(findUs.mapsUrl || externalMap)">
            <v-icon icon="mdi-map-search-outline" size="40" />
            <span>{{ t('openMaps') }}</span>
          </a>
          <iframe
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            :src="mapSrc"
            :title="tr(findUs.title)"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
  import { computed } from 'vue'
  import { useLocale } from '@/composables/useLocale'
  import { useSettings } from '@/composables/useSettings'
  import { linkProps, whatsappUrl } from '@/utils/links'

  const props = defineProps({
    findUs: { type: Object, required: true },
    alt: { type: Boolean, default: false },
  })

  const { settings } = useSettings()
  const { t, tr } = useLocale()

  const email = computed(() => settings.value.contact.email)
  const waUrl = computed(() => whatsappUrl(settings.value.contact.whatsappNumber))
  const phoneDigits = computed(() => (props.findUs.phone || '').replace(/[^\d+]/g, ''))

  // Teks tombol tanpa emoji di depan (ikon sudah disediakan tombol)
  const mapsLabel = computed(() => (tr(props.findUs.buttonText) || '').replace(/^[^\p{L}\p{N}]+/u, '').trim() || t('openMaps'))
  const externalMap = computed(() => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(props.findUs.address || '')}`)

  // Peta Google tanpa API key, berdasarkan alamat
  const mapSrc = computed(() => props.findUs.address
    ? `https://maps.google.com/maps?q=${encodeURIComponent(props.findUs.address)}&z=16&output=embed`
    : '')
</script>

<style scoped>
  .find {
    display: grid;
    grid-template-columns: 1fr;
    overflow: hidden;
  }

  @media (min-width: 960px) {
    .find {
      grid-template-columns: 1fr 1.1fr;
    }
  }

  .find-info {
    padding: clamp(28px, 5vw, 56px);
  }

  .find-list {
    display: grid;
    gap: 20px;
    margin: 32px 0 0;
  }

  .find-row {
    display: flex;
    gap: 16px;
  }

  .find-row dd {
    margin: 0;
    line-height: 1.55;
  }

  .find-icon {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: var(--primary-soft);
    color: var(--theme-primary);
  }

  [data-scheme='dark'] .find-icon {
    color: var(--theme-navbar-active);
  }

  .find-label {
    font-size: 0.8125rem;
    font-weight: 600;
    color: var(--theme-background-muted-text);
  }

  .find-link {
    color: inherit;
    text-decoration: none;
    overflow-wrap: anywhere;
  }

  .find-link:hover {
    color: var(--theme-primary);
  }

  .find-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 36px;
  }

  .find-ghost {
    color: var(--theme-background-text) !important;
    border-color: var(--border-strong) !important;
    font-weight: 600;
  }

  .find-map {
    position: relative;
    min-height: 320px;
    border-top: 1px solid var(--border);
    background: var(--theme-background-section);
  }

  @media (min-width: 960px) {
    .find-map {
      border-top: 0;
      border-left: 1px solid var(--border);
    }
  }

  .map-fallback {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    color: var(--theme-background-muted-text);
    font-weight: 600;
    text-decoration: none;
    background-image: radial-gradient(color-mix(in srgb, var(--theme-background-text) 10%, transparent) 1px, transparent 1px);
    background-size: 18px 18px;
  }

  .find-map iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }

  @media (max-width: 599.98px) {
    .find-actions :deep(.v-btn) {
      flex: 1 1 100%;
    }
  }
</style>
