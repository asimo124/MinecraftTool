<script setup>
import { computed } from 'vue'

const props = defineProps({ percent: { type: Number, required: true } })

// Like the XP bar: bright green only when it's full.
const fill = computed(() =>
  props.percent === 100 ? 'bg-xp-full' : props.percent >= 50 ? 'bg-warning-600' : 'bg-danger-600',
)
</script>

<template>
  <div class="flex items-center gap-3">
    <div
      class="w-full rounded-full h-2 bg-xp-track"
      role="progressbar"
      aria-label="Ingredients you have"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="percent"
    >
      <div class="h-2 rounded-full" :class="fill" :style="{ width: `${percent}%` }"></div>
    </div>
    <span class="w-11 shrink-0 text-end text-sm font-semibold text-neutral-900 dark:text-white">{{ percent }}%</span>
  </div>
</template>
