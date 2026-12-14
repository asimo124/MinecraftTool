import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { cleanInventory, toQuantity } from '@/utils/inventory'

export const STORAGE_KEY = 'mcplanner.inventory.v1'

function read(json) {
  try {
    return cleanInventory(JSON.parse(json)).items
  } catch {
    return {}
  }
}

function load() {
  try {
    return read(localStorage.getItem(STORAGE_KEY))
  } catch {
    return {}
  }
}

export const useInventoryStore = defineStore('inventory', () => {
  /** { itemId: quantity }, in the order items were added. */
  const items = ref(load())
  /** False when the browser refuses to store data, e.g. in some private windows. */
  const canSave = ref(true)

  const isEmpty = computed(() => Object.keys(items.value).length === 0)

  watch(
    items,
    (value) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
        canSave.value = true
      } catch {
        canSave.value = false
      }
    },
    { deep: true, flush: 'sync' },
  )

  // Follow changes made in another tab, so the two don't overwrite each other.
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY && event.newValue !== JSON.stringify(items.value)) {
      items.value = read(event.newValue)
    }
  })

  function quantity(id) {
    return items.value[id] ?? 0
  }

  function set(id, value) {
    const amount = toQuantity(value)
    if (amount === null) return
    if (amount === 0) delete items.value[id]
    else items.value[id] = amount
  }

  function add(id, amount) {
    set(id, quantity(id) + amount)
  }

  function replace(newItems) {
    items.value = { ...newItems }
  }

  return { items, canSave, isEmpty, quantity, set, add, replace, clear: () => replace({}) }
})
