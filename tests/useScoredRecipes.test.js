import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { scoreRecipes } from '@/api/client'
import { useScoredRecipes } from '@/composables/useScoredRecipes'
import { useInventoryStore } from '@/stores/inventory'

vi.mock('@/api/client', () => ({ scoreRecipes: vi.fn() }))

const response = (name) => ({ data: [name], meta: { total: 1, page: 1, last_page: 3 } })
const settle = (ms) => vi.advanceTimersByTimeAsync(ms)

beforeEach(() => {
  vi.useFakeTimers()
  localStorage.clear()
  setActivePinia(createPinia())
  scoreRecipes.mockReset().mockResolvedValue(response('first'))
})
afterEach(() => vi.useRealTimers())

async function start() {
  const list = useScoredRecipes(() => ({}))
  list.isActive.value = true
  await settle(1)
  return list
}

it('sends one request for a burst of changes and keeps old rows meanwhile', async () => {
  const list = await start()
  const inventory = useInventoryStore()
  scoreRecipes.mockClear().mockResolvedValue(response('second'))

  for (let i = 0; i < 5; i++) {
    inventory.add('coal', 1)
    await settle(100)
  }
  expect(scoreRecipes).not.toHaveBeenCalled()
  expect(list.rows.value).toEqual(['first'])

  await settle(300)
  expect(scoreRecipes).toHaveBeenCalledTimes(1)
  expect(scoreRecipes.mock.calls[0][0].inventory).toEqual({ coal: 5 })
  expect(list.rows.value).toEqual(['second'])
})

it('ignores a slow response that a newer request replaced', async () => {
  const list = await start()
  const inventory = useInventoryStore()
  let finishSlow
  scoreRecipes.mockReturnValueOnce(new Promise((resolve) => (finishSlow = resolve)))
  inventory.set('coal', 1)
  await settle(300)
  scoreRecipes.mockResolvedValueOnce(response('newest'))
  inventory.set('coal', 2)
  await settle(300)
  finishSlow(response('stale'))
  await settle(1)
  expect(list.rows.value).toEqual(['newest'])
})

it('returns to page 1 when the inventory changes', async () => {
  const list = await start()
  list.page.value = 3
  await settle(1)
  useInventoryStore().set('coal', 1)
  await nextTick()
  await settle(300)
  expect(list.page.value).toBe(1)
  expect(scoreRecipes.mock.lastCall[0].page).toBe(1)
})

it('keeps rows on failure, and retries by itself when rate limited', async () => {
  const list = await start()
  scoreRecipes.mockRejectedValueOnce({ response: { status: 429 } })
  useInventoryStore().set('coal', 1)
  await settle(300)
  expect([list.error.value, list.rows.value]).toEqual(['rate-limited', ['first']])
  scoreRecipes.mockResolvedValueOnce(response('recovered'))
  await settle(10000)
  expect([list.error.value, list.rows.value]).toEqual([null, ['recovered']])
})

it('makes no requests while off screen, then catches up', async () => {
  const list = await start()
  list.isActive.value = false
  scoreRecipes.mockClear()
  useInventoryStore().set('coal', 1)
  await settle(1000)
  expect(scoreRecipes).not.toHaveBeenCalled()
  list.isActive.value = true
  await settle(1)
  expect(scoreRecipes).toHaveBeenCalledTimes(1)
})
