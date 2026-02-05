<template>
  <AuthLayout>
    <div class="mx-auto w-full max-w-md">
      <!-- Card -->
      <div class="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-8 shadow-xl backdrop-blur">
        <div class="mb-8 text-center">
          <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-2xl font-bold text-white shadow-lg">H</div>
          <h1 class="text-2xl font-bold tracking-tight text-white">HRIS</h1>
          <p class="mt-1 text-sm text-slate-400">Human Resource Information System</p>
        </div>

        <form class="space-y-5" @submit.prevent="onSubmit">
          <div>
            <label for="email" class="mb-1.5 block text-sm font-medium text-slate-300">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              autocomplete="email"
              required
              class="w-full rounded-lg border border-slate-600 bg-slate-800/80 px-4 py-2.5 text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              placeholder="you@company.com"
            />
            <p v-if="errors.email" class="mt-1 text-sm text-red-400">{{ errors.email }}</p>
          </div>
          <div>
            <label for="password" class="mb-1.5 block text-sm font-medium text-slate-300">Password</label>
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              required
              class="w-full rounded-lg border border-slate-600 bg-slate-800/80 px-4 py-2.5 text-white placeholder-slate-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30"
              placeholder="••••••••"
            />
            <p v-if="errors.password" class="mt-1 text-sm text-red-400">{{ errors.password }}</p>
          </div>
          <div class="flex items-center justify-between">
            <label class="flex items-center gap-2 text-sm text-slate-400">
              <input v-model="form.remember" type="checkbox" class="rounded border-slate-600 bg-slate-800 text-primary-600 focus:ring-primary-500" />
              Remember me
            </label>
          </div>
          <button
            type="submit"
            :disabled="loading"
            class="w-full rounded-lg bg-primary-600 py-2.5 font-medium text-white shadow-md transition hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-60"
          >
            {{ loading ? 'Signing in…' : 'Sign in' }}
          </button>
        </form>

        <p class="mt-6 text-center text-xs text-slate-500">
          Default user: test@example.com / password
        </p>
      </div>
    </div>
  </AuthLayout>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: '',
  remember: false,
})
const errors = reactive({ email: '', password: '' })
const loading = ref(false)
const showPassword = ref(false)

async function onSubmit() {
  errors.email = ''
  errors.password = ''
  loading.value = true
  try {
    await authStore.login({ email: form.email, password: form.password, remember: form.remember })
    const redirect = router.currentRoute.value.query.redirect
    router.push(redirect ? { path: redirect } : { name: 'dashboard' })
  } catch (err) {
    const msg = err.response?.data?.message || err.message || 'Login failed.'
    if (err.response?.status === 422) {
      const e = err.response.data.errors
      if (e?.email) errors.email = e.email[0]
      if (e?.password) errors.password = e.password[0]
    } else {
      errors.password = msg
    }
  } finally {
    loading.value = false
  }
}
</script>
