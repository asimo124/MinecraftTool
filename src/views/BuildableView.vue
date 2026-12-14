<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import PageHeader from '@/components/PageHeader.vue'
import RecipeList from '@/components/RecipeList.vue'
import RecipeTypeFilter from '@/components/RecipeTypeFilter.vue'
import { useInventoryStore } from '@/stores/inventory'
import { useRecipesStore } from '@/stores/recipes'

const inventory = useInventoryStore()
const recipes = useRecipesStore()

// Only ask the server for scores while they're on screen.
onMounted(() => (recipes.isActive = true))
onBeforeUnmount(() => (recipes.isActive = false))
</script>

<template>
  <PageHeader title="What can I build?" is-home />

  <div v-if="inventory.isEmpty" class="card border-0 overflow-hidden mb-6">
    <EmptyState
      icon="solar:bag-2-outline"
      title="Your inventory is empty"
      text="Add what you have in game, and the recipes you can make will rise to the top."
    >
      <RouterLink :to="{ name: 'inventory' }" class="btn btn-primary-600 items-center gap-2">
        <iconify-icon icon="ic:baseline-plus"></iconify-icon> Add items
      </RouterLink>
    </EmptyState>
  </div>

  <div class="card p-0 rounded-xl border-0 overflow-hidden">
    <div class="card-header border-b border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 py-4 px-6 flex flex-col gap-4">
      <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
        <div class="icon-field grow sm:grow-0 sm:w-64">
          <input
            v-model="recipes.filters.q"
            type="text"
            maxlength="100"
            class="form-control h-11 text-sm"
            aria-label="Filter recipes by name"
            placeholder="Filter by name"
          />
          <iconify-icon icon="ion:search-outline" class="icon"></iconify-icon>
        </div>
        <select
          v-model.number="recipes.filters.minPercent"
          class="form-select form-select-sm !w-auto !pe-9 h-11 disabled:opacity-50"
          aria-label="Minimum percent"
          :disabled="recipes.filters.onlyBuildable"
        >
          <option :value="0">Any percent</option>
          <option v-for="percent in [25, 50, 75, 90]" :key="percent" :value="percent">{{ percent }}% or more</option>
        </select>
        <label class="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-neutral-600 dark:text-neutral-200">
          <input v-model="recipes.filters.onlyBuildable" type="checkbox" class="form-check-input border" />
          100% only
        </label>
        <p v-if="recipes.meta" class="mb-0 ms-auto text-sm text-neutral-600 dark:text-neutral-200" role="status">
          {{ recipes.meta.total.toLocaleString() }} {{ recipes.meta.total === 1 ? 'recipe' : 'recipes' }}
        </p>
      </div>
      <RecipeTypeFilter v-model="recipes.filters.types" />
    </div>

    <RecipeList
      v-model:page="recipes.page"
      :rows="recipes.rows"
      :meta="recipes.meta"
      :error="recipes.error"
      :is-loading="recipes.isLoading"
      @retry="recipes.retry"
    >
      <template #empty>
        <EmptyState icon="iconoir:search" title="No recipes match" text="Try a lower percent or fewer filters.">
          <button type="button" class="btn btn-outline-primary-600" @click="recipes.clearFilters">Clear filters</button>
        </EmptyState>
      </template>
    </RecipeList>
  </div>
</template>
