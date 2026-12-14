import { computed, ref, watch } from 'vue'
import { scoreRecipes } from '@/api/client'
import { useInventoryStore } from '@/stores/inventory'

const DEBOUNCE_MS = 300
const RATE_LIMIT_RETRY_MS = 10000

/**
 * A page of recipes scored against the inventory. Refetches when the inventory
 * or the query changes, and keeps the last rows while doing so.
 *
 * @param {() => { filters?: object, usesItem?: string | null }} getQuery
 */
export function useScoredRecipes(getQuery) {
  const inventory = useInventoryStore()

  const rows = ref([])
  const meta = ref(null)
  const page = ref(1)
  const error = ref(null) // null | 'unreachable' | 'rate-limited' | 'not-found'
  const isLoading = ref(false)
  const isActive = ref(false)

  // Everything that changes the result, apart from the page.
  const query = computed(() => JSON.stringify({ ...getQuery(), inventory: inventory.items }))

  let loadedKey = null
  let timer = null
  let controller = null

  const key = () => `${page.value}:${query.value}`

  function cancel() {
    clearTimeout(timer)
    controller?.abort()
    controller = null
    isLoading.value = false
  }

  async function load() {
    cancel()
    const requestKey = key()
    const request = (controller = new AbortController())
    const { filters = {}, usesItem = null, inventory: items } = JSON.parse(query.value)
    isLoading.value = true

    try {
      const response = await scoreRecipes(
        { inventory: items, ...filters, page: page.value },
        { usesItem, signal: request.signal },
      )
      if (controller !== request) return
      rows.value = response.data
      meta.value = response.meta
      error.value = null
      loadedKey = requestKey
    } catch (exception) {
      if (controller !== request) return
      const status = exception.response?.status
      error.value = status === 429 ? 'rate-limited' : status === 404 ? 'not-found' : 'unreachable'
      if (status === 429) timer = setTimeout(load, RATE_LIMIT_RETRY_MS)
    } finally {
      if (controller === request) {
        isLoading.value = false
        controller = null
      }
    }
  }

  function refresh(delay) {
    if (!isActive.value) return
    if (key() === loadedKey && !error.value) {
      cancel() // changed back before the request went out
      return
    }
    clearTimeout(timer)
    timer = setTimeout(load, delay)
  }

  watch(query, () => {
    page.value = 1
    refresh(DEBOUNCE_MS)
  })
  watch(page, () => refresh(0))
  watch(isActive, (active) => (active ? refresh(0) : cancel()))

  function reset() {
    cancel()
    rows.value = []
    meta.value = null
    error.value = null
    loadedKey = null
  }

  return { rows, meta, page, error, isLoading, isActive, retry: load, reset }
}
