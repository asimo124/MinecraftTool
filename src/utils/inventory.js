export const MAX_QUANTITY = 100000

const ITEM_ID = /^[a-z0-9_./-]+$/

/** A whole number from 0 to the API's limit, or null when it isn't a number at all. */
export function toQuantity(value) {
  const number = Math.floor(Number(value))
  if (value === null || value === '' || !Number.isFinite(number)) return null
  return Math.min(Math.max(number, 0), MAX_QUANTITY)
}

/**
 * Keep the usable entries of an untrusted inventory (saved or imported).
 * @param {(id: string) => boolean} [isKnown] optionally reject items the game doesn't have
 */
export function cleanInventory(data, isKnown = () => true) {
  const items = {}
  let rejected = 0
  if (data === null || typeof data !== 'object' || Array.isArray(data)) return { items, rejected }

  for (const [key, value] of Object.entries(data)) {
    const id = key.replace(/^minecraft:/, '')
    const quantity = typeof value === 'number' ? toQuantity(value) : null
    if (quantity === 0) continue
    if (quantity === null || !ITEM_ID.test(id) || !isKnown(id)) rejected++
    else items[id] = quantity
  }
  return { items, rejected }
}
