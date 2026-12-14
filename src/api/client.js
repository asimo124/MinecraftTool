import axios from 'axios'
import { clearSession, token } from '@/utils/session'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { Accept: 'application/json' },
  timeout: 15000,
})

let onSignedOut = () => {}

/** Called when the server no longer accepts the session, e.g. after it expires. */
export function setSignedOutHandler(handler) {
  onSignedOut = handler
}

api.interceptors.request.use((config) => {
  if (token.value) config.headers.Authorization = `Bearer ${token.value}`
  return config
})

api.interceptors.response.use(
  (response) => {
    // A wrong API address often answers 200 with a web page (the app's own index.html).
    // Treat that as a failed request instead of passing undefined data to the app.
    if (response.data === null || typeof response.data !== 'object') {
      throw new Error(`Expected JSON from ${response.config.baseURL}${response.config.url}. Check VITE_API_URL.`)
    }
    return response
  },
  (error) => {
    // Ignore replies to an older session than the current one.
    const sent = error.config?.headers?.Authorization
    if (error.response?.status === 401 && token.value && sent === `Bearer ${token.value}`) {
      clearSession()
      onSignedOut()
    }
    return Promise.reject(error)
  },
)

export async function login(email, password) {
  return (await api.post('/login', { email, password })).data
}

export async function logout() {
  await api.post('/logout')
}

export async function fetchMeta() {
  return (await api.get('/minecraft/meta')).data.data
}

export async function fetchItems() {
  return (await api.get('/minecraft/items', { params: { limit: 5000 } })).data.data
}

export async function fetchItem(item) {
  return (await api.get(`/minecraft/items/${encodeURIComponent(item)}`)).data.data
}

/** Score recipes against an inventory. `usesItem` limits them to recipes that use that item. */
export async function scoreRecipes(body, { usesItem = null, signal } = {}) {
  const path = usesItem ? `/items/${encodeURIComponent(usesItem)}/uses` : '/recipes/buildable'
  return (await api.post(`/minecraft${path}`, body, { signal })).data
}
