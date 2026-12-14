<script setup>
import { computed, ref, useId, watch } from 'vue'
import { useItemsStore } from '@/stores/items'

const props = defineProps({
  label: { type: String, required: true },
  placeholder: { type: String, default: 'Search items' },
  /** Push content down instead of floating over it, for scrolling containers. */
  inline: Boolean,
})
const emit = defineEmits(['select'])

const items = useItemsStore()
const listId = useId()
const input = ref(null)
const text = ref('')
const isOpen = ref(false)
const highlighted = ref(0)

const results = computed(() => items.search(text.value))
const showList = computed(() => isOpen.value && text.value.trim() !== '')

watch(text, () => {
  highlighted.value = 0
  isOpen.value = true
})

function move(step) {
  if (!results.value.length) return
  isOpen.value = true
  highlighted.value = (highlighted.value + step + results.value.length) % results.value.length
}

function choose(result) {
  if (!result) return
  emit('select', result.item)
  text.value = ''
  isOpen.value = false
}

defineExpose({ focus: () => input.value?.focus() })
</script>

<template>
  <div class="relative">
    <div class="icon-field">
      <input
        ref="input"
        v-model="text"
        type="text"
        role="combobox"
        autocomplete="off"
        spellcheck="false"
        class="form-control h-11 text-sm"
        :aria-label="label"
        :aria-expanded="showList"
        :aria-controls="listId"
        :aria-activedescendant="showList && results.length ? `${listId}-${highlighted}` : undefined"
        :placeholder="placeholder"
        @focus="isOpen = true"
        @blur="isOpen = false"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="showList && choose(results[highlighted])"
        @keydown.esc="isOpen = false"
      />
      <iconify-icon icon="ion:search-outline" class="icon"></iconify-icon>
    </div>
    <ul
      v-show="showList"
      :id="listId"
      role="listbox"
      :aria-label="label"
      class="mt-1 w-full overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 shadow-lg dark:border-neutral-600 dark:bg-neutral-700"
      :class="props.inline ? '' : 'absolute start-0 top-full z-40'"
    >
      <li
        v-for="(result, index) in results"
        :id="`${listId}-${index}`"
        :key="result.item"
        role="option"
        :aria-selected="index === highlighted"
        class="cursor-pointer px-4 py-2 text-sm text-neutral-900"
        :class="index === highlighted ? 'bg-diamond' : 'dark:text-white'"
        @mousedown.prevent="choose(result)"
        @mousemove="highlighted = index"
      >
        {{ result.name }}
      </li>
      <li v-if="!results.length" class="px-4 py-2 text-sm text-neutral-500 dark:text-neutral-300">
        {{ items.isLoaded ? 'No items match' : items.failed ? "Items couldn't be loaded" : 'Loading items…' }}
      </li>
    </ul>
  </div>
</template>
