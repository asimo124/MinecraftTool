<script setup>
import { RouterLink } from 'vue-router'

defineProps({ title: { type: String, required: true }, isHome: Boolean })
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-2 mb-6">
    <h1 class="h6 font-semibold mb-0 dark:text-white">{{ title }}</h1>
    <ul v-if="!isHome" class="flex items-center gap-[6px]">
      <li class="font-medium">
        <RouterLink to="/" class="flex items-center gap-2 text-neutral-600 hover:text-primary-600 dark:text-white dark:hover:text-primary-600">
          <iconify-icon icon="solar:home-smile-angle-outline" class="icon text-lg"></iconify-icon>
          What can I build?
        </RouterLink>
      </li>
      <li class="text-neutral-600 dark:text-white">-</li>
      <li class="text-neutral-600 font-medium dark:text-white">{{ title }}</li>
    </ul>
  </div>
</template>
