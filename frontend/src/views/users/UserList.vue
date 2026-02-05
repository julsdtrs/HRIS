<template>
  <DashboardLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="text-xl font-semibold text-slate-800">User Accounts</h1>
        <router-link
          :to="{ name: 'user-accounts-create' }"
          class="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-500"
        >
          Add User
        </router-link>
      </div>

      <div v-if="loading" class="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        Loading users…
      </div>
      <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {{ error }}
      </div>
      <div v-else class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[500px] text-left text-sm">
            <thead class="border-b border-slate-200 bg-slate-50">
              <tr>
                <th class="px-4 py-3 font-medium text-slate-700">Name</th>
                <th class="px-4 py-3 font-medium text-slate-700">Email</th>
                <th class="px-4 py-3 font-medium text-slate-700">Role</th>
                <th class="w-28 px-4 py-3 text-right font-medium text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="user in users"
                :key="user.id"
                class="border-b border-slate-100 hover:bg-slate-50/50"
              >
                <td class="px-4 py-3 font-medium text-slate-800">{{ user.name }}</td>
                <td class="px-4 py-3 text-slate-600">{{ user.email }}</td>
                <td class="px-4 py-3 text-slate-600">
                  <span v-if="user.role" class="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
                    {{ user.role.name }}
                  </span>
                  <span v-else class="text-slate-400">—</span>
                </td>
                <td class="px-4 py-3 text-right">
                  <router-link
                    :to="{ name: 'user-accounts-edit', params: { id: user.id } }"
                    class="font-medium text-primary-600 hover:underline"
                  >
                    Edit
                  </router-link>
                  <button
                    type="button"
                    class="ml-3 font-medium text-red-600 hover:underline disabled:opacity-50 disabled:no-underline"
                    :disabled="isCurrentUser(user.id)"
                    :title="isCurrentUser(user.id) ? 'Cannot delete your own account' : 'Delete user'"
                    @click="confirmDelete(user)"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-if="users.length === 0" class="px-4 py-8 text-center text-slate-500">
          No users yet. Add a user to get started.
        </div>
        <div
          v-if="meta && meta.last_page > 1"
          class="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2"
        >
          <span class="text-sm text-slate-600">
            Page {{ meta.current_page }} of {{ meta.last_page }} ({{ meta.total }} total)
          </span>
          <div class="flex gap-2">
            <button
              type="button"
              class="rounded border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              :disabled="meta.current_page <= 1"
              @click="load(meta.current_page - 1)"
            >
              Previous
            </button>
            <button
              type="button"
              class="rounded border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              :disabled="meta.current_page >= meta.last_page"
              @click="load(meta.current_page + 1)"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { userService } from '@/services/userService'
import { useAuthStore } from '@/stores/auth'

const users = ref([])
const meta = ref(null)
const loading = ref(true)
const error = ref('')

const authStore = useAuthStore()
const currentUserId = computed(() => authStore.user?.id)

function isCurrentUser(id) {
  return currentUserId.value != null && Number(id) === Number(currentUserId.value)
}

async function load(page = 1) {
  loading.value = true
  error.value = ''
  try {
    const res = await userService.list({ per_page: 10, page })
    users.value = Array.isArray(res.data) ? res.data : []
    meta.value = res.meta ?? null
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load users'
  } finally {
    loading.value = false
  }
}

function confirmDelete(user) {
  if (isCurrentUser(user.id)) return
  if (!window.confirm(`Delete user "${user.name}" (${user.email})? This cannot be undone.`)) return
  userService.delete(user.id).then(() => load(meta.value?.current_page ?? 1))
}

onMounted(() => load())
</script>
