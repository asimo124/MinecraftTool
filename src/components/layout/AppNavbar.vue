<script setup>
import { useRouter } from 'vue-router'
import ItemPicker from '@/components/ItemPicker.vue'
import { useTheme } from '@/composables/useTheme'
import { useAuthStore } from '@/stores/auth'

defineProps({ isCollapsed: Boolean })
defineEmits(['toggle', 'open-mobile'])

const router = useRouter()
const auth = useAuthStore()
const { isDark, toggle: toggleTheme } = useTheme()

async function signOut() {
  await auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="navbar-header border-b border-neutral-200 dark:border-neutral-600">
    <div class="flex items-center justify-between gap-4">
      <div class="flex grow items-center gap-4">
        <button
          type="button"
          class="sidebar-toggle"
          :class="{ active: isCollapsed }"
          :aria-label="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
          @click="$emit('toggle')"
        >
          <i class="ri-menu-fold-line icon non-active"></i>
          <i class="ri-menu-unfold-line icon active"></i>
        </button>
        <button type="button" class="sidebar-mobile-toggle" aria-label="Open menu" @click="$emit('open-mobile')">
          <i class="ri-menu-line icon"></i>
        </button>
        <ItemPicker
          class="w-full max-w-[24.25rem]"
          label="Look up an item"
          placeholder="Look up an item"
          @select="(item) => router.push({ name: 'item', params: { item } })"
        />
      </div>
      <div class="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-primary-600 hover:text-primary-600 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <i class="text-xl" :class="isDark ? 'ri-sun-line' : 'ri-moon-line'"></i>
        </button>
        <button
          type="button"
          class="h-11 rounded-full border border-neutral-200 bg-white px-3 text-sm font-medium text-neutral-600 transition-colors hover:border-primary-600 hover:text-primary-600 sm:px-4 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
          :title="auth.user?.email"
          @click="signOut"
        >
          Logout
        </button>
      </div>
    </div>
  </div>
</template>
