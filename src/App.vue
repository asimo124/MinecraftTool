<script setup>
import { onMounted, ref, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import { useItemsStore } from '@/stores/items'

const route = useRoute()
const isCollapsed = ref(false)
const isMobileOpen = ref(false)

onMounted(useItemsStore().load)
watch(() => route.path, () => (isMobileOpen.value = false))
</script>

<template>
  <AppSidebar :is-collapsed="isCollapsed" :is-mobile-open="isMobileOpen" @close="isMobileOpen = false" />
  <div v-if="isMobileOpen" class="fixed inset-0 z-[25] bg-black/50 xl:hidden" @click="isMobileOpen = false"></div>

  <!-- flex-nowrap: with the template's flex-wrap, wide content stretches the page on phones -->
  <main class="dashboard-main !flex-nowrap" :class="{ active: isCollapsed }">
    <AppNavbar :is-collapsed="isCollapsed" @toggle="isCollapsed = !isCollapsed" @open-mobile="isMobileOpen = true" />
    <div class="dashboard-main-body">
      <RouterView />
    </div>
    <AppFooter />
  </main>
</template>
