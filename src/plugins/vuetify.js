import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'

// Warna di sini hanya nilai awal; warna sebenarnya diatur admin
// (settings/homepage.colorScheme) dan diterapkan lewat composables/useTheme.js
export default createVuetify({
  theme: {
    defaultTheme: 'snovelab',
    themes: {
      snovelab: {
        dark: true,
        colors: {
          primary: '#2563EB',
          secondary: '#64748B',
          accent: '#38BDF8',
          background: '#0F172A',
          surface: '#1E293B',
          'on-background': '#F1F5F9',
          'on-surface': '#F1F5F9',
        },
      },
    },
  },
  defaults: {
    VBtn: { style: 'text-transform: none; letter-spacing: normal;' },
  },
})
