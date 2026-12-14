<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import QuantityStepper from '@/components/QuantityStepper.vue'
import { useInventoryStore } from '@/stores/inventory'
import { useItemsStore } from '@/stores/items'

defineProps({ compact: Boolean })
defineEmits(['done'])

const inventory = useInventoryStore()
const items = useItemsStore()
const steppers = ref({})

// Newest first, so an item just added is next to the search box.
const rows = computed(() =>
  Object.entries(inventory.items)
    .map(([item, quantity]) => ({ item, quantity, name: items.nameOf(item) }))
    .reverse(),
)

defineExpose({ focusItem: (item) => steppers.value[item]?.focus() })
</script>

<template>
  <ul>
    <li
      v-for="row in rows"
      :key="row.item"
      class="border-b border-neutral-200 last:border-b-0 dark:border-neutral-600"
      :class="compact ? 'py-2.5' : 'flex flex-wrap items-center justify-between gap-3 py-3'"
    >
      <div class="flex items-center justify-between gap-2" :class="{ 'mb-1.5': compact }">
        <RouterLink
          :to="{ name: 'item', params: { item: row.item } }"
          class="font-medium text-neutral-900 hover:text-primary-600 dark:text-white"
          :class="{ 'text-sm': compact }"
        >
          {{ row.name }}
        </RouterLink>
        <button
          v-if="compact"
          type="button"
          class="text-neutral-500 hover:text-danger-600 dark:text-neutral-300"
          :aria-label="`Remove ${row.name}`"
          @click="inventory.set(row.item, 0)"
        >
          <iconify-icon icon="radix-icons:cross-2"></iconify-icon>
        </button>
      </div>
      <div class="flex max-w-full items-center gap-3">
        <QuantityStepper
          :ref="(el) => (el ? (steppers[row.item] = el) : delete steppers[row.item])"
          :model-value="row.quantity"
          :item-name="row.name"
          :compact="compact"
          @update:model-value="(quantity) => inventory.set(row.item, quantity)"
          @done="$emit('done')"
        />
        <button
          v-if="!compact"
          type="button"
          class="bg-danger-100 dark:bg-danger-600/25 hover:bg-danger-200 text-danger-600 dark:text-danger-400 w-9 h-9 flex justify-center items-center rounded-full"
          :aria-label="`Remove ${row.name}`"
          @click="inventory.set(row.item, 0)"
        >
          <iconify-icon icon="mingcute:delete-2-line" class="text-lg"></iconify-icon>
        </button>
      </div>
    </li>
  </ul>
</template>
