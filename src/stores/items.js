import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { fetchItems, fetchMeta } from '@/api/client'

/** Every item in the game. Loaded once, so searching and naming items is instant. */
export const useItemsStore = defineStore('items', () => {
  const items = ref([])
  const version = ref('')
  const failed = ref(false)
  let loading = null

  const names = computed(() => new Map(items.value.map(({ item, name }) => [item, name])))
  const isLoaded = computed(() => items.value.length > 0)

  function load() {
    if (isLoaded.value) return Promise.resolve()
    failed.value = false
    loading ??= Promise.all([fetchItems(), fetchMeta()])
      .then(([list, meta]) => {
        items.value = list
        version.value = meta.mc_version
      })
      .catch(() => {
        failed.value = true
      })
      .finally(() => {
        loading = null
      })
    return loading
  }

  function nameOf(id) {
    return names.value.get(id) ?? id.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
  }

  /** Best matches first: exact name, then names starting with the text, then the rest. */
  function search(text, limit = 8) {
    const term = text.trim().toLowerCase()
    if (!term) return []
    const rank = (name) => (name === term ? 0 : name.startsWith(term) ? 1 : 2)
    return items.value
      .filter(({ item, name }) => name.toLowerCase().includes(term) || item.includes(term))
      .sort((a, b) => rank(a.name.toLowerCase()) - rank(b.name.toLowerCase()) || a.name.localeCompare(b.name))
      .slice(0, limit)
  }

  return { items, version, failed, isLoaded, load, nameOf, has: (id) => names.value.has(id), search }
})
