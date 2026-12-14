import axios from 'axios'

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || '/api'}/minecraft`,
  headers: { Accept: 'application/json' },
  timeout: 15000,
})

export async function fetchMeta() {
  return (await api.get('/meta')).data.data
}

export async function fetchItems() {
  return (await api.get('/items', { params: { limit: 5000 } })).data.data
}

export async function fetchItem(item) {
  return (await api.get(`/items/${encodeURIComponent(item)}`)).data.data
}

/** Score recipes against an inventory. `usesItem` limits them to recipes that use that item. */
export async function scoreRecipes(body, { usesItem = null, signal } = {}) {
  const path = usesItem ? `/items/${encodeURIComponent(usesItem)}/uses` : '/recipes/buildable'
  return (await api.post(path, body, { signal })).data
}
