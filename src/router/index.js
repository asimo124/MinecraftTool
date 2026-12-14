import { createRouter, createWebHistory } from 'vue-router'
import BuildableView from '@/views/BuildableView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'buildable', component: BuildableView, meta: { title: 'What can I build?' } },
    { path: '/inventory', name: 'inventory', component: () => import('@/views/InventoryView.vue'), meta: { title: 'My inventory' } },
    { path: '/uses/:item?', name: 'uses', component: () => import('@/views/UsesView.vue'), meta: { title: 'What uses this?' } },
    { path: '/item/:item', name: 'item', component: () => import('@/views/ItemView.vue'), meta: { title: 'Item' } },
    { path: '/:path(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Page not found' } },
  ],
  scrollBehavior: (to, from, saved) => saved ?? { top: 0 },
})

router.afterEach((to) => {
  document.title = `${to.meta.title} · Crafting Planner`
})

export default router
