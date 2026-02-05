<template>
  <DashboardLayout>
    <div class="space-y-6">
      <div class="flex items-center gap-4">
        <router-link
          :to="{ name: 'user-accounts' }"
          class="text-slate-500 hover:text-slate-700"
          aria-label="Back"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </router-link>
        <h1 class="text-xl font-semibold text-slate-800">{{ isEdit ? 'Edit User' : 'Add User' }}</h1>
      </div>

      <div v-if="loading" class="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        Loading…
      </div>
      <form v-else class="space-y-6" @submit.prevent="onSubmit">
        <p v-if="errors._" class="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{{ errors._ }}</p>

        <div class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div class="grid gap-4 sm:grid-cols-2">
            <div>
              <label for="name" class="mb-1 block text-sm font-medium text-slate-700">Name</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                autocomplete="name"
                class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Full name"
              />
              <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ firstError(errors.name) }}</p>
            </div>
            <div>
              <label for="email" class="mb-1 block text-sm font-medium text-slate-700">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                autocomplete="email"
                class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="user@example.com"
              />
              <p v-if="errors.email" class="mt-1 text-sm text-red-600">{{ firstError(errors.email) }}</p>
            </div>
          </div>

          <div class="mt-4">
            <label for="role_id" class="mb-1 block text-sm font-medium text-slate-700">Role</label>
            <select
              id="role_id"
              v-model="form.role_id"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option :value="null">No role</option>
              <option v-for="role in roles" :key="role.id" :value="role.id">
                {{ role.name }} ({{ role.slug }})
              </option>
            </select>
            <p v-if="errors.role_id" class="mt-1 text-sm text-red-600">{{ firstError(errors.role_id) }}</p>
          </div>

          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label for="password" class="mb-1 block text-sm font-medium text-slate-700">
                {{ isEdit ? 'New password (leave blank to keep current)' : 'Password' }}
              </label>
              <input
                id="password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                :required="!isEdit"
                autocomplete="new-password"
                class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                :placeholder="isEdit ? 'Leave blank to keep' : 'Min 8 characters'"
              />
              <p v-if="errors.password" class="mt-1 text-sm text-red-600">{{ firstError(errors.password) }}</p>
            </div>
            <div v-if="form.password">
              <label for="password_confirmation" class="mb-1 block text-sm font-medium text-slate-700">
                Confirm password
              </label>
              <input
                id="password_confirmation"
                v-model="form.password_confirmation"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="Confirm password"
              />
              <p v-if="errors.password_confirmation" class="mt-1 text-sm text-red-600">
                {{ firstError(errors.password_confirmation) }}
              </p>
            </div>
          </div>
          <div v-if="form.password" class="mt-2 flex items-center gap-2">
            <input
              id="show_password"
              v-model="showPassword"
              type="checkbox"
              class="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            />
            <label for="show_password" class="text-sm text-slate-600">Show password</label>
          </div>
        </div>

        <div class="flex gap-3">
          <button
            type="submit"
            :disabled="saving"
            class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-500 disabled:opacity-60"
          >
            {{ saving ? 'Saving…' : (isEdit ? 'Update User' : 'Create User') }}
          </button>
          <router-link
            :to="{ name: 'user-accounts' }"
            class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </router-link>
        </div>
      </form>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { userService } from '@/services/userService'
import { roleService } from '@/services/roleService'

const route = useRoute()
const router = useRouter()
const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role_id: null,
})
const errors = reactive({})
const saving = ref(false)
const loading = ref(true)
const showPassword = ref(false)
const roles = ref([])

function firstError(val) {
  return Array.isArray(val) ? val[0] : val
}

onMounted(async () => {
  loading.value = true
  try {
    const [rolesRes, userRes] = await Promise.all([
      roleService.list(),
      isEdit.value ? userService.get(route.params.id) : null,
    ])
    roles.value = rolesRes ?? []
    if (userRes) {
      form.name = userRes.name
      form.email = userRes.email
      form.role_id = userRes.role_id ?? null
    }
  } catch (e) {
    if (isEdit.value) errors._ = e.response?.data?.message || e.message || 'Failed to load user'
    else console.error('Failed to load roles', e)
  } finally {
    loading.value = false
  }
})

async function onSubmit() {
  Object.keys(errors).forEach((k) => delete errors[k])
  saving.value = true
  try {
    const payload = {
      name: form.name,
      email: form.email,
      role_id: form.role_id || null,
    }
    if (form.password) {
      payload.password = form.password
      payload.password_confirmation = form.password_confirmation
    }
    if (isEdit.value) {
      await userService.update(route.params.id, payload)
      router.push({ name: 'user-accounts' })
    } else {
      if (!form.password) {
        errors.password = ['The password field is required.']
        return
      }
      payload.password = form.password
      payload.password_confirmation = form.password_confirmation
      await userService.create(payload)
      router.push({ name: 'user-accounts' })
    }
  } catch (e) {
    const msg = e.response?.data
    if (e.response?.status === 422 && msg?.errors) {
      Object.keys(msg.errors).forEach((k) => {
        errors[k] = msg.errors[k]
      })
    } else {
      errors._ = msg?.message || e.message || 'Request failed'
    }
  } finally {
    saving.value = false
  }
}
</script>
