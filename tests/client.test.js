import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { fetchItems, setSignedOutHandler } from '@/api/client'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'
import { useItemsStore } from '@/stores/items'
import { safeRedirectPath } from '@/utils/safeRedirect'
import { clearSession, saveSession, token } from '@/utils/session'

const server = vi.hoisted(() => vi.fn())
vi.mock('axios', async (original) => {
  const { default: axios } = await original()
  const adapter = async (config) => {
    const { status = 200, data } = server(config)
    const response = { status, headers: {}, config, data }
    if (status >= 400) throw Object.assign(new Error(`HTTP ${status}`), { config, response })
    return response
  }
  return { default: { create: (config) => axios.create({ ...config, adapter }) } }
})

beforeEach(() => {
  setActivePinia(createPinia())
  clearSession()
})
afterEach(() => {
  server.mockReset()
  setSignedOutHandler(() => {})
})

it('treats a web page in place of JSON as a failed request', async () => {
  server.mockReturnValue({ data: '<!doctype html><html></html>' })
  await expect(fetchItems()).rejects.toThrow('VITE_API_URL')

  const items = useItemsStore()
  await items.load()
  expect([items.failed, items.isLoaded]).toEqual([true, false])
})

it('signs in, sends the token, and remembers the session', async () => {
  server.mockReturnValue({ data: { token: '1|abc', user: { id: 1, email: 'steve@example.com' } } })
  const auth = useAuthStore()
  expect(await auth.login('steve@example.com', 'test')).toBe(true)
  expect(auth.isAuthenticated).toBe(true)
  expect(localStorage.getItem('mcplanner_token')).toBe('"1|abc"')

  server.mockReturnValue({ data: { data: [] } })
  await fetchItems()
  expect(server.mock.lastCall[0].headers.Authorization).toBe('Bearer 1|abc')
})

it('explains a rejected login', async () => {
  server.mockReturnValue({ status: 422, data: { errors: { email: ['The provided credentials are incorrect.'] } } })
  const auth = useAuthStore()
  expect(await auth.login('steve@example.com', 'wrong')).toBe(false)
  expect([auth.error, auth.isAuthenticated]).toEqual(['The provided credentials are incorrect.', false])
})

it('signs out once when the session expires', async () => {
  const handler = vi.fn()
  setSignedOutHandler(handler)
  saveSession('1|old', { id: 1 })
  server.mockReturnValue({ status: 401, data: {} })
  await Promise.allSettled([fetchItems(), fetchItems()])
  expect(token.value).toBe(null)
  expect(handler).toHaveBeenCalledTimes(1)
})

it('signs out locally even when the server is down', async () => {
  saveSession('1|abc', { id: 1 })
  server.mockReturnValue({ status: 500, data: {} })
  await useAuthStore().logout()
  expect(token.value).toBe(null)
})

it('sends signed-out visitors to the login page and back', async () => {
  await router.push('/uses/coal')
  expect(router.currentRoute.value.fullPath).toBe('/login?redirect=/uses/coal')
  saveSession('1|abc', { id: 1 })
  await router.push('/login?redirect=/uses/stick')
  expect(router.currentRoute.value.fullPath).toBe('/uses/stick')
})

it('only redirects within the app', () => {
  expect(['/inventory', '//evil.com', '/\\evil.com', 'https://evil.com', undefined].map(safeRedirectPath)).toEqual(['/inventory', '', '', '', ''])
})
