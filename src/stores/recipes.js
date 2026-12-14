import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { useScoredRecipes } from '@/composables/useScoredRecipes'

/** The "What can I build?" list. Kept in a store so its filters and rows survive navigation. */
export const useRecipesStore = defineStore('recipes', () => {
  const filters = reactive({ q: '', types: [], minPercent: 0, onlyBuildable: false })

  const scored = useScoredRecipes(() => ({
    filters: {
      q: filters.q.trim(),
      types: filters.types,
      min_percent: filters.onlyBuildable ? 100 : filters.minPercent,
    },
  }))

  function clearFilters() {
    Object.assign(filters, { q: '', types: [], minPercent: 0, onlyBuildable: false })
  }

  return { filters, clearFilters, ...scored }
})
