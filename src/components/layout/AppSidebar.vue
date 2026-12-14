<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import InventoryManager from '@/components/InventoryManager.vue'

defineProps({ isCollapsed: Boolean, isMobileOpen: Boolean })
defineEmits(['close'])

const route = useRoute()
const links = [
  { name: 'buildable', label: 'What can I build?', icon: 'solar:home-smile-angle-outline' },
  { name: 'inventory', label: 'My inventory', icon: 'solar:bag-2-outline' },
  { name: 'uses', label: 'What uses this?', icon: 'iconoir:search' },
]

// The inventory page already has the full version.
const showInventory = computed(() => route.name !== 'inventory')
</script>

<template>
  <aside class="sidebar" :class="{ active: isCollapsed, 'sidebar-open': isMobileOpen }" aria-label="Main">
    <button type="button" class="sidebar-close-btn !mt-4" aria-label="Close menu" @click="$emit('close')">
      <iconify-icon icon="radix-icons:cross-2"></iconify-icon>
    </button>
    <div>
      <RouterLink to="/" class="sidebar-logo">
        <img src="/images/logo.svg" alt="Crafting Planner" class="light-logo" />
        <img src="/images/logo-light.svg" alt="Crafting Planner" class="dark-logo" />
        <img src="/images/logo-icon.svg" alt="Crafting Planner" class="logo-icon" />
      </RouterLink>
    </div>
    <div class="sidebar-menu-area">
      <ul id="sidebar-menu" class="sidebar-menu">
        <li v-for="link in links" :key="link.name">
          <RouterLink :to="{ name: link.name }" :class="{ 'active-page': route.name === link.name }">
            <iconify-icon :icon="link.icon" class="menu-icon"></iconify-icon>
            <span>{{ link.label }}</span>
          </RouterLink>
        </li>
        <li v-if="showInventory" class="sidebar-menu-group-title">My inventory</li>
      </ul>
      <InventoryManager v-if="showInventory && !isCollapsed" compact />
    </div>
  </aside>
</template>
