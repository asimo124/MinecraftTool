<script setup>
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import EmptyState from '@/components/EmptyState.vue'
import ItemPicker from '@/components/ItemPicker.vue'
import PageHeader from '@/components/PageHeader.vue'
import RecipeList from '@/components/RecipeList.vue'
import { useScoredRecipes } from '@/composables/useScoredRecipes'
import { useItemsStore } from '@/stores/items'

const route = useRoute()
const router = useRouter()
const items = useItemsStore()

const item = computed(() => (route.name === 'uses' && route.params.item) || null)
const name = computed(() => (item.value ? items.nameOf(item.value) : ''))
const { rows, meta, page, error, isLoading, isActive, retry, reset } = useScoredRecipes(() => ({ usesItem: item.value }))

// Another item's recipes shouldn't stay up under the new heading.
watch(item, () => {
  reset()
  isActive.value = item.value !== null
}, { flush: 'sync' })
onMounted(() => (isActive.value = item.value !== null))
onBeforeUnmount(() => (isActive.value = false))
</script>

<template>
  <PageHeader title="What uses this?" />

  <div class="card p-0 rounded-xl border-0">
    <div class="card-header py-4 px-6 flex flex-wrap items-center justify-between gap-3">
      <ItemPicker
        class="w-full sm:w-80"
        label="Find recipes that use an item"
        placeholder="Search any item"
        @select="(id) => router.push({ name: 'uses', params: { item: id } })"
      />
      <p v-if="item && error !== 'not-found'" class="mb-0">
        <template v-if="meta">{{ `${meta.total} ${meta.total === 1 ? 'recipe uses' : 'recipes use'} ` }}</template>
        <RouterLink :to="{ name: 'item', params: { item } }" class="font-semibold text-primary-600 hover:underline dark:text-primary-400">{{ name }}</RouterLink>
      </p>
    </div>

    <EmptyState v-if="!item" icon="iconoir:search" title="Pick an item" text="See every recipe that uses it, and how close you are to making each one." />
    <EmptyState v-else-if="error === 'not-found'" title="No such item" text="Search for an item above." />
    <RecipeList v-else v-model:page="page" :rows="rows" :meta="meta" :error="error" :is-loading="isLoading" @retry="retry">
      <template #empty>
        <EmptyState title="No recipes use this item" :text="`${name} isn't an ingredient in any recipe covered here.`" />
      </template>
    </RecipeList>
  </div>
</template>
