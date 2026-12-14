import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import * as api from '@/api/client'
import { clearSession, saveSession, token, user } from '@/utils/session'

function messageFor(exception) {
  const status = exception.response?.status
  if (status === 422) return exception.response.data?.errors?.email?.[0] ?? 'Check your email and password.'
  if (status === 429) return 'Too many tries. Wait a minute, then try again.'
  return "Can't reach the server. Try again in a moment."
}

/** Signs in with the same accounts as MyBudgetLP (Laravel Sanctum tokens). */
export const useAuthStore = defineStore('auth', () => {
  const isLoading = ref(false)
  const error = ref('')
  const isAuthenticated = computed(() => Boolean(token.value))

  async function login(email, password) {
    isLoading.value = true
    error.value = ''
    try {
      const session = await api.login(email, password)
      if (!session.token) throw new Error('No token in the login response.')
      saveSession(session.token, session.user)
      return true
    } catch (exception) {
      error.value = messageFor(exception)
      return false
    } finally {
      isLoading.value = false
    }
  }

  async function logout() {
    try {
      await api.logout()
    } catch {
      // Sign out here even if the server can't be reached.
    }
    clearSession()
  }

  return { user, isLoading, error, isAuthenticated, login, logout }
})
