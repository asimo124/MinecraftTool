<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchItem } from '@/api/client'
import EmptyState from '@/components/EmptyState.vue'
import IngredientChip from '@/components/IngredientChip.vue'
import PageHeader from '@/components/PageHeader.vue'
import QuantityStepper from '@/components/QuantityStepper.vue'
import { useInventoryStore } from '@/stores/inventory'
import { useItemsStore } from '@/stores/items'
import { stationLabel } from '@/utils/recipeTypes'

const route = useRoute()
const inventory = useInventoryStore()
const items = useItemsStore()

const id = ref(route.params.item)
const detail = ref(null)
const error = ref(null) // null | 'unreachable' | 'not-found'

const recipes = computed(() =>
  (detail.value?.recipes ?? []).map((recipe) => ({
    ...recipe,
    ingredients: recipe.ingredients.map((ingredient) => ({
      ...ingredient,
      have: ingredient.options.reduce((total, option) => total + inventory.quantity(option), 0),
    })),
  })),
)

async function load() {
  const item = id.value
  detail.value = null
  error.value = null
  try {
    const response = await fetchItem(item)
    if (item !== id.value) return
    detail.value = response
    document.title = `${response.name} · Crafting Planner`
  } catch (exception) {
    if (item === id.value) error.value = exception.response?.status === 404 ? 'not-found' : 'unreachable'
  }
}

watch(
  () => route.params.item,
  (item) => {
    if (route.name !== 'item') return
    id.value = item
    load()
  },
  { immediate: true },
)
</script>

<template>
  <PageHeader :title="error === 'not-found' ? 'No such item' : items.nameOf(id)" />

  <div class="card p-0 rounded-xl border-0">
    <EmptyState v-if="error === 'not-found'" title="No such item" text="Use the search at the top to look up another one." />
    <EmptyState v-else-if="error" icon="ph:warning-bold" title="Can't reach the recipe server" text="Check that it is running, then try again.">
      <button type="button" class="btn btn-primary-600 items-center gap-2" @click="load">
        <iconify-icon icon="lucide:refresh-cw"></iconify-icon> Try again
      </button>
    </EmptyState>
    <template v-else>
      <div class="card-header py-4 px-6 flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-3">
          <p class="mb-0 font-medium">You have</p>
          <QuantityStepper
            :model-value="inventory.quantity(id)"
            :item-name="items.nameOf(id)"
            @update:model-value="(quantity) => inventory.set(id, quantity)"
          />
        </div>
        <RouterLink :to="{ name: 'uses', params: { item: id } }" class="btn btn-outline-primary-600 !px-4 !py-2 text-sm">
          What uses this?
        </RouterLink>
      </div>

      <div v-if="!detail" role="status" class="animate-pulse p-6">
        <div class="h-4 w-1/2 rounded-full bg-neutral-200 dark:bg-neutral-600"></div>
        <span class="sr-only">Loading…</span>
      </div>
      <EmptyState
        v-else-if="!recipes.length"
        title="No recipe makes this"
        text="You find it in the world, or it comes from a recipe not covered here, such as brewing or dyeing."
      />
      <ul v-else>
        <li v-for="recipe in recipes" :key="recipe.key" class="border-b border-neutral-200 px-6 py-5 last:border-b-0 dark:border-neutral-600">
          <h2 class="mb-3 text-base font-semibold">
            {{ stationLabel(recipe.type) }}, makes {{ recipe.result.count }}
          </h2>
          <div class="flex flex-wrap gap-3">
            <IngredientChip v-for="(ingredient, index) in recipe.ingredients" :key="index" :ingredient="ingredient" />
          </div>
        </li>
      </ul>
    </template>
  </div>
</template>
