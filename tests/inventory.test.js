import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { STORAGE_KEY, useInventoryStore } from '@/stores/inventory'
import { cleanInventory, toQuantity } from '@/utils/inventory'

const saved = () => JSON.parse(localStorage.getItem(STORAGE_KEY))

beforeEach(() => {
  localStorage.clear()
  setActivePinia(createPinia())
})

describe('inventory store', () => {
  it('saves every change and restores it on the next visit', () => {
    const inventory = useInventoryStore()
    inventory.set('oak_log', 3)
    inventory.add('oak_log', 16)
    expect(saved()).toEqual({ oak_log: 19 })

    setActivePinia(createPinia())
    expect(useInventoryStore().items).toEqual({ oak_log: 19 })
  })

  it('removes an item at zero and stays within the limit', () => {
    const inventory = useInventoryStore()
    inventory.set('coal', 1)
    inventory.add('coal', -1)
    expect(inventory.isEmpty).toBe(true)
    inventory.set('coal', 5000000)
    expect(inventory.quantity('coal')).toBe(100000)
  })

  it('starts empty when the saved data is damaged', () => {
    localStorage.setItem(STORAGE_KEY, '{oops')
    expect(useInventoryStore().items).toEqual({})
  })
})

it('cleans imported inventories', () => {
  const data = { 'minecraft:coal': 5, stick: 2.7, torch: 0, chest: '4', 'Bad Key': 1, modded_gem: 1 }
  expect(cleanInventory(data, (id) => id !== 'modded_gem')).toEqual({ items: { coal: 5, stick: 2 }, rejected: 3 })
  expect(cleanInventory([1, 2]).items).toEqual({})
  expect(cleanInventory(null).items).toEqual({})
})

it('reads typed quantities', () => {
  expect(['12', '', 'abc', '-4', '1.9'].map(toQuantity)).toEqual([12, null, null, 0, 1])
})
