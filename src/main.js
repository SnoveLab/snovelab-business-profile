import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import reveal from './directives/reveal'
import router from './router'

import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/inter/800.css'
import './styles/main.css'

createApp(App).use(vuetify).use(router).directive('reveal', reveal).mount('#app')
