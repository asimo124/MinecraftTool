<script setup>
import { useItemsStore } from '@/stores/items'

const items = useItemsStore()
</script>

<template>
  <footer class="d-footer">
    <div class="flex items-center justify-between gap-3 flex-wrap">
      <p class="mb-0 text-neutral-600">
        Crafting Planner<template v-if="items.version"> · Minecraft: Java Edition {{ items.version }}</template>
      </p>
      <p class="mb-0 text-neutral-600 text-sm">
        Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.
      </p>
    </div>
  </footer>
</template>
