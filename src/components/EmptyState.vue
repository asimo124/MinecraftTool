<script setup>
defineProps({
  icon: { type: String, default: 'fa-solid:box-open' },
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <div class="py-10 px-6 text-center">
    <iconify-icon :icon="icon" class="text-5xl text-neutral-400"></iconify-icon>
    <h2 class="text-lg font-semibold mt-4 mb-1">{{ title }}</h2>
    <p v-if="text" class="text-secondary-light mb-0">{{ text }}</p>
    <div v-if="$slots.default" class="mt-6 flex flex-wrap justify-center gap-3"><slot /></div>
  </div>
</template>
