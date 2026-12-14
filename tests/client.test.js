import { createPinia, setActivePinia } from 'pinia'
import { afterEach, expect, it, vi } from 'vitest'
import { fetchItems } from '@/api/client'
import { useItemsStore } from '@/stores/items'

const respond = vi.hoisted(() => vi.fn())
vi.mock('axios', async (original) => {
  const { default: axios } = await original()
  const create = (config) => axios.create({ ...config, adapter: async (request) => ({ status: 200, headers: {}, config: request, data: respond() }) })
  return { default: { create } }
})

afterEach(() => respond.mockReset())

it('treats a web page in place of JSON as a failed request', async () => {
  respond.mockReturnValue('<!doctype html><html></html>')
  await expect(fetchItems()).rejects.toThrow('VITE_API_URL')

  setActivePinia(createPinia())
  const items = useItemsStore()
  await items.load()
  expect([items.failed, items.isLoaded]).toEqual([true, false])
})

it('passes real data through', async () => {
  respond.mockReturnValue({ data: [{ item: 'coal', name: 'Coal' }] })
  expect(await fetchItems()).toEqual([{ item: 'coal', name: 'Coal' }])
})
