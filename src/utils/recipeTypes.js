/** How recipe types are grouped for the player: by the block you make them at. */
export const STATIONS = [
  { label: 'Crafting table', types: ['crafting_shaped', 'crafting_shapeless'] },
  { label: 'Furnace', types: ['smelting'] },
  { label: 'Blast furnace', types: ['blasting'] },
  { label: 'Smoker', types: ['smoking'] },
  { label: 'Campfire', types: ['campfire_cooking'] },
  { label: 'Stonecutter', types: ['stonecutting'] },
  { label: 'Smithing table', types: ['smithing_transform'] },
]

export function stationLabel(type) {
  return STATIONS.find((station) => station.types.includes(type))?.label ?? type
}
