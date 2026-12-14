<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useItemsStore } from '@/stores/items'

const SHOWN_OPTIONS = 4

const props = defineProps({
  /** { label, needed, have, options } */
  ingredient: { type: Object, required: true },
})

const items = useItemsStore()
const missing = computed(() => Math.max(0, props.ingredient.needed - props.ingredient.have))
const optionNames = computed(() => props.ingredient.options.map(items.nameOf))
/** What an "Any …" ingredient accepts. Empty when the label already names every option. */
const optionSummary = computed(() => {
  if (optionNames.value.every((name) => props.ingredient.label.includes(name))) return ''
  const extra = optionNames.value.length - SHOWN_OPTIONS
  return optionNames.value.slice(0, SHOWN_OPTIONS).join(', ') + (extra > 0 ? ` and ${extra} more` : '')
})
</script>

<template>
  <div
    class="rounded-lg border px-4 py-2.5"
    :class="
      missing
        ? 'bg-danger-100 dark:bg-danger-600/25 border-danger-600'
        : 'bg-success-100 dark:bg-success-600/25 border-success-600'
    "
  >
    <div class="flex flex-wrap items-baseline gap-x-2">
      <RouterLink
        v-if="ingredient.options.length === 1"
        :to="{ name: 'item', params: { item: ingredient.options[0] } }"
        class="font-medium text-neutral-900 underline-offset-2 hover:underline dark:text-white"
      >
        {{ ingredient.label }}
      </RouterLink>
      <span v-else class="font-medium text-neutral-900 dark:text-white">{{ ingredient.label }}</span>
      <span class="text-sm text-neutral-900 dark:text-white">
        have {{ ingredient.have.toLocaleString() }} / need {{ ingredient.needed }}
      </span>
      <span v-if="missing" class="text-sm font-semibold text-danger-700 dark:text-danger-200">{{ missing }} missing</span>
    </div>
    <p v-if="optionSummary" class="mb-0 text-xs text-neutral-700 dark:text-neutral-200" :title="optionNames.join(', ')">
      {{ optionSummary }}
    </p>
  </div>
</template>
