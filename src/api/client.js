import axios from 'axios'

const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || '/api'}/minecraft`,
  headers: { Accept: 'application/json' },
  timeout: 15000,
})

// A wrong API address often answers 200 with a web page (the app's own index.html).
// Treat that as a failed request instead of passing undefined data to the app.
api.interceptors.response.use((response) => {
  if (response.data === null || typeof response.data !== 'object' || !('data' in response.data)) {
    throw new Error(`Expected JSON from ${response.config.baseURL}${response.config.url}. Check VITE_API_URL.`)
  }
  return response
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
