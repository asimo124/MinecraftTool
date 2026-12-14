import { createPinia } from 'pinia'
import { createApp } from 'vue'
import { addCollection } from 'iconify-icon'
import App from './App.vue'
import collections from './assets/icons/iconify.json'
import router from './router'
import './assets/template/css/lib/inter.css'
import './assets/template/css/remixicon.css'
import './assets/template/scss/style.scss'
import './assets/minecraft-theme.css'

// Only the icons the app uses, so none are fetched from a CDN.
collections.forEach((collection) => addCollection(collection))

createApp(App).use(createPinia()).use(router).mount('#app')
