<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { safeRedirectPath } from '@/utils/safeRedirect'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

async function onSubmit() {
  if (await auth.login(email.value.trim(), password.value)) {
    router.replace(safeRedirectPath(route.query.redirect) || { name: 'buildable' })
  }
}
</script>

<template>
  <main class="flex min-h-screen flex-wrap bg-white dark:bg-dark-2">
    <div class="hidden lg:block lg:w-1/2">
      <div class="flex h-full flex-col items-center justify-center bg-primary-50 dark:bg-dark-1">
        <img src="/images/logo-icon.svg" alt="" class="mb-6 w-40" />
        <p class="max-w-sm text-center text-lg text-neutral-600 dark:text-neutral-300">
          See what you can build from what you have
        </p>
      </div>
    </div>
    <div class="flex w-full flex-col justify-center px-6 py-8 lg:w-1/2">
      <div class="mx-auto w-full max-w-[464px]">
        <div class="mb-8">
          <img src="/images/logo.svg" alt="" class="mb-4 max-w-[190px] dark:hidden" />
          <img src="/images/logo-light.svg" alt="" class="mb-4 hidden max-w-[190px] dark:block" />
          <h1 class="mb-2 !text-2xl font-semibold text-neutral-900 dark:text-white">Sign in to Crafting Planner</h1>
          <p class="text-neutral-500 dark:text-neutral-300">Use the same email and password as MyBudget</p>
        </div>

        <form class="space-y-4" @submit.prevent="onSubmit">
          <div>
            <label class="form-label" for="email">Email</label>
            <input id="email" v-model="email" type="email" autocomplete="username" required class="form-control h-14 rounded-xl px-4" />
          </div>
          <div>
            <label class="form-label" for="password">Password</label>
            <div class="relative">
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
                class="form-control h-14 rounded-xl px-4 !pe-16"
              />
              <button
                type="button"
                class="absolute end-4 top-1/2 -translate-y-1/2 text-sm text-neutral-500 dark:text-neutral-300"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                {{ showPassword ? 'Hide' : 'Show' }}
              </button>
            </div>
          </div>

          <p v-if="auth.error" role="alert" class="text-sm text-danger-600 dark:text-danger-400">{{ auth.error }}</p>

          <button type="submit" class="btn btn-primary mt-4 h-14 w-full items-center justify-center rounded-xl text-sm" :disabled="auth.isLoading">
            {{ auth.isLoading ? 'Signing in…' : 'Sign in' }}
          </button>
        </form>
      </div>
    </div>
  </main>
</template>
