<script setup>
import { computed } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import RecipeRow from '@/components/RecipeRow.vue'

const props = defineProps({
  rows: { type: Array, required: true },
  meta: { type: Object, default: null },
  error: { type: String, default: null },
  isLoading: Boolean,
})
defineEmits(['retry'])
const page = defineModel('page', { type: Number, default: 1 })

const errorText = computed(() =>
  props.error === 'rate-limited'
    ? 'Too many updates in the last minute. The list will catch up by itself shortly.'
    : "Can't reach the recipe server, so these scores may be out of date.",
)
const pageLink =
  'page-link bg-primary-50 dark:bg-primary-600/25 text-secondary-light font-medium rounded-lg border-0 px-5 py-2.5 flex items-center justify-center disabled:opacity-50'

function goTo(next) {
  page.value = next
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <div :aria-busy="isLoading">
    <EmptyState
      v-if="error && !meta"
      icon="ph:warning-bold"
      :title="error === 'rate-limited' ? 'One moment' : 'Can\'t reach the recipe server'"
      :text="error === 'rate-limited' ? errorText : 'Check that it is running, then try again.'"
    >
      <button type="button" class="btn btn-primary-600 items-center gap-2" :disabled="isLoading" @click="$emit('retry')">
        <iconify-icon icon="lucide:refresh-cw"></iconify-icon> Try again
      </button>
    </EmptyState>

    <div v-else-if="!meta" role="status" class="animate-pulse">
      <div v-for="n in 8" :key="n" class="flex items-center gap-4 border-b border-neutral-200 px-6 py-5 dark:border-neutral-600">
        <div class="h-4 grow rounded-full bg-neutral-200 dark:bg-neutral-600"></div>
        <div class="h-2 w-56 rounded-full bg-neutral-200 dark:bg-neutral-600"></div>
      </div>
      <span class="sr-only">Loading recipes…</span>
    </div>

    <template v-else>
      <div
        v-if="error"
        class="alert bg-warning-100 dark:bg-warning-600/25 text-neutral-900 dark:text-white border-b border-warning-600 px-6 py-[11px] flex flex-wrap items-center justify-between gap-2"
        role="alert"
      >
        {{ errorText }}
        <button type="button" class="font-semibold underline" :disabled="isLoading" @click="$emit('retry')">Try again</button>
      </div>

      <ul v-if="rows.length">
        <RecipeRow v-for="row in rows" :key="row.recipe.key" :row="row" />
      </ul>
      <slot v-else name="empty" />

      <nav v-if="meta.last_page > 1" class="px-6 py-4 border-t border-neutral-200 dark:border-neutral-600" aria-label="Pages">
        <ul class="pagination flex flex-wrap items-center gap-2 justify-center">
          <li class="page-item">
            <button type="button" :class="pageLink" :disabled="page <= 1" @click="goTo(page - 1)">Previous</button>
          </li>
          <li class="px-3 text-sm text-neutral-600 dark:text-neutral-200">Page {{ meta.page }} of {{ meta.last_page }}</li>
          <li class="page-item">
            <button type="button" :class="pageLink" :disabled="page >= meta.last_page" @click="goTo(page + 1)">Next</button>
          </li>
        </ul>
      </nav>
    </template>
  </div>
</template>
