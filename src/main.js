import { createPinia } from 'pinia'
import { createApp } from 'vue'
import { addCollection } from 'iconify-icon'
import { setSignedOutHandler } from './api/client'
import App from './App.vue'
import collections from './assets/icons/iconify.json'
import router from './router'
import './assets/template/css/lib/inter.css'
import './assets/template/css/remixicon.css'
import './assets/template/scss/style.scss'
import './assets/minecraft-theme.css'

// Only the icons the app uses, so none are fetched from a CDN.
collections.forEach((collection) => addCollection(collection))

// When the session expires, sign in again and come back to the same page.
setSignedOutHandler(() => {
  const { fullPath, meta } = router.currentRoute.value
  if (!meta.guest) router.push({ name: 'login', query: { redirect: fullPath } })
})

const app = createApp(App).use(createPinia()).use(router)

// Wait for the login check, so a signed-out visitor never sees the app flash up.
router.isReady().then(() => app.mount('#app'))
