<script setup>
import { useRouter } from 'vue-router'
import ItemPicker from '@/components/ItemPicker.vue'
import { useTheme } from '@/composables/useTheme'

defineProps({ isCollapsed: Boolean })
defineEmits(['toggle', 'open-mobile'])

const router = useRouter()
const { isDark, toggle: toggleTheme } = useTheme()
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
      <button
        type="button"
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-primary-600 hover:text-primary-600 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
        @click="toggleTheme"
      >
        <i class="text-xl" :class="isDark ? 'ri-sun-line' : 'ri-moon-line'"></i>
      </button>
    </div>
  </div>
</template>
