<script setup>
import { ref, useId } from 'vue'
import { RouterLink } from 'vue-router'
import IngredientChip from '@/components/IngredientChip.vue'
import PercentBar from '@/components/PercentBar.vue'
import { stationLabel } from '@/utils/recipeTypes'

defineProps({ row: { type: Object, required: true } })

const isOpen = ref(false)
const detailsId = useId()
</script>

<template>
  <li class="border-b border-neutral-200 last:border-b-0 dark:border-neutral-600">
    <button
      type="button"
      class="flex w-full flex-wrap items-center gap-x-4 gap-y-2 px-6 py-3 text-start hover:bg-neutral-50 dark:hover:bg-neutral-700"
      :aria-expanded="isOpen"
      :aria-controls="detailsId"
      @click="isOpen = !isOpen"
    >
      <iconify-icon
        icon="solar:alt-arrow-right-linear"
        class="shrink-0 text-neutral-500 transition-transform dark:text-neutral-300"
        :class="{ 'rotate-90': isOpen }"
      ></iconify-icon>
      <span class="min-w-0 grow basis-40">
        <span class="font-medium text-neutral-900 dark:text-white">
          {{ row.recipe.result.name }}<template v-if="row.recipe.result.count > 1"> ×{{ row.recipe.result.count }}</template>
        </span>
        <span class="block text-sm text-neutral-500 dark:text-neutral-300">{{ stationLabel(row.recipe.type) }}</span>
      </span>
      <span
        v-if="row.craftable_times"
        class="shrink-0 bg-success-100 dark:bg-success-600/25 text-success-700 dark:text-success-400 border border-success-600 px-3 py-1 rounded font-medium text-sm"
      >
        Craft {{ row.craftable_times }}{{ row.craftable_times === 999 ? '+' : '' }}×
      </span>
      <PercentBar class="w-full shrink-0 sm:w-56" :percent="row.percent" />
    </button>
    <div v-if="isOpen" :id="detailsId" class="px-6 pb-4">
      <div class="flex flex-wrap gap-3">
        <IngredientChip v-for="(ingredient, index) in row.ingredients" :key="index" :ingredient="ingredient" />
      </div>
      <RouterLink
        :to="{ name: 'item', params: { item: row.recipe.result.item } }"
        class="mt-3 text-sm font-medium text-primary-600 hover:underline dark:text-primary-400"
      >
        About {{ row.recipe.result.name }}
      </RouterLink>
    </div>
  </li>
</template>
