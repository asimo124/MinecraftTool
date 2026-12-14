<script setup>
import { ref } from 'vue'
import EmptyState from '@/components/EmptyState.vue'
import InventoryManager from '@/components/InventoryManager.vue'
import PageHeader from '@/components/PageHeader.vue'
import { useInventoryStore } from '@/stores/inventory'
import { useItemsStore } from '@/stores/items'
import { cleanInventory } from '@/utils/inventory'

const inventory = useInventoryStore()
const items = useItemsStore()

const fileInput = ref(null)
const message = ref(null) // { text, isError }
const previous = ref(null) // what Undo restores

function replaceWith(newItems, text) {
  previous.value = inventory.isEmpty ? null : { ...inventory.items }
  inventory.replace(newItems)
  message.value = { text, isError: false }
}

function undo() {
  inventory.replace(previous.value)
  previous.value = null
  message.value = null
}

function exportFile() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(inventory.items, null, 2)], { type: 'application/json' }))
  Object.assign(document.createElement('a'), { href: url, download: 'minecraft-inventory.json' }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

async function importFile(event) {
  const file = event.target.files[0]
  event.target.value = '' // so choosing the same file again works
  if (!file) return

  previous.value = null
  let result
  try {
    result = cleanInventory(JSON.parse(await file.text()), items.isLoaded ? items.has : undefined)
  } catch {
    message.value = { text: `${file.name} isn't a valid JSON file. Your inventory wasn't changed.`, isError: true }
    return
  }

  const count = Object.keys(result.items).length
  if (!count) {
    message.value = { text: `No Minecraft items found in ${file.name}. Your inventory wasn't changed.`, isError: true }
    return
  }
  const skipped = result.rejected ? ` Skipped ${result.rejected} that weren't recognized.` : ''
  replaceWith(result.items, `Imported ${count} ${count === 1 ? 'item' : 'items'}.${skipped}`)
}

const button = 'btn btn-outline-primary-600 items-center gap-2 !px-4 !py-2 text-sm disabled:opacity-50 disabled:pointer-events-none'
</script>

<template>
  <PageHeader title="My inventory" />

  <div class="card p-0 rounded-xl border-0">
    <div class="card-header py-4 px-6 flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-lg font-semibold mb-0">What you have</h2>
      <div class="flex flex-wrap gap-2">
        <button type="button" :class="button" @click="fileInput.click()">
          <iconify-icon icon="solar:upload-linear"></iconify-icon> Import
        </button>
        <button type="button" :class="button" :disabled="inventory.isEmpty" @click="exportFile">
          <iconify-icon icon="solar:download-linear"></iconify-icon> Export
        </button>
        <button type="button" :class="button" :disabled="inventory.isEmpty" @click="replaceWith({}, 'Inventory cleared.')">
          <iconify-icon icon="mingcute:delete-2-line"></iconify-icon> Clear all
        </button>
        <input ref="fileInput" type="file" accept=".json,application/json" class="hidden" aria-label="Inventory file" @change="importFile" />
      </div>
    </div>
    <div class="card-body p-6">
      <div
        v-if="message"
        class="alert mb-4 rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-neutral-900 dark:text-white"
        :class="message.isError ? 'bg-danger-100 dark:bg-danger-600/25' : 'bg-success-100 dark:bg-success-600/25'"
        role="status"
      >
        {{ message.text }}
        <button v-if="previous" type="button" class="font-semibold underline" @click="undo">Undo</button>
      </div>
      <InventoryManager />
      <EmptyState
        v-if="inventory.isEmpty"
        icon="solar:bag-2-outline"
        title="Nothing here yet"
        text="Search for an item above, then type how many you have. Changes save automatically in this browser."
      />
    </div>
  </div>
</template>
