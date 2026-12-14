import { ref } from 'vue'

const TOKEN_KEY = 'mcplanner_token'
const USER_KEY = 'mcplanner_user'

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

/** The signed-in session. Kept in memory too, so it works when the browser blocks storage. */
export const token = ref(read(TOKEN_KEY))
export const user = ref(read(USER_KEY))

export function saveSession(newToken, newUser) {
  token.value = newToken
  user.value = newUser
  try {
    localStorage.setItem(TOKEN_KEY, JSON.stringify(newToken))
    localStorage.setItem(USER_KEY, JSON.stringify(newUser))
  } catch {
    // The session just won't outlast this page.
  }
}

export function clearSession() {
  token.value = null
  user.value = null
  try {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  } catch {
    // Nothing was stored.
  }
}
