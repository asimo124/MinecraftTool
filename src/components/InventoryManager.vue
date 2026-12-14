<script setup>
import { nextTick, ref } from 'vue'
import InventoryList from '@/components/InventoryList.vue'
import ItemPicker from '@/components/ItemPicker.vue'
import { useInventoryStore } from '@/stores/inventory'

defineProps({ compact: Boolean })

const inventory = useInventoryStore()
const picker = ref(null)
const list = ref(null)

// Pick an item, type how many, press Enter, and you're back at the search box.
async function pick(item) {
  if (!inventory.quantity(item)) inventory.set(item, 1)
  await nextTick()
  list.value?.focusItem(item)
}
</script>

<template>
  <div>
    <ItemPicker ref="picker" label="Add an item to my inventory" placeholder="Add an item" :inline="compact" @select="pick" />
    <p v-if="!inventory.canSave" class="text-danger-600 dark:text-danger-400 text-sm mt-2 mb-0">
      Your browser is blocking storage, so this inventory will be lost when you close the page.
    </p>
    <InventoryList v-if="!inventory.isEmpty" ref="list" class="mt-2" :compact="compact" @done="picker.focus()" />
    <p v-else-if="compact" class="text-neutral-500 dark:text-neutral-300 text-sm mt-3 mb-0">
      Nothing here yet. Add what you have in game.
    </p>
  </div>
</template>
