<script setup>
import { STATIONS } from '@/utils/recipeTypes'

/** Selected API recipe types. Empty means all. */
const types = defineModel({ type: Array, required: true })

const isOn = (station) => station.types.every((type) => types.value.includes(type))

function toggle(station) {
  types.value = isOn(station)
    ? types.value.filter((type) => !station.types.includes(type))
    : [...types.value, ...station.types]
}
</script>

<template>
  <div class="flex flex-wrap gap-2" role="group" aria-label="Made at">
    <button
      v-for="station in STATIONS"
      :key="station.label"
      type="button"
      class="rounded-lg border px-3 py-1.5 text-sm font-medium transition"
      :class="
        isOn(station)
          ? 'border-primary-600 bg-primary-600 text-white'
          : 'border-neutral-300 text-neutral-600 hover:border-primary-600 hover:text-primary-600 dark:border-neutral-500 dark:text-neutral-200'
      "
      :aria-pressed="isOn(station)"
      @click="toggle(station)"
    >
      {{ station.label }}
    </button>
  </div>
</template>
