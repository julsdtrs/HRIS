<template>
  <DashboardLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="text-xl font-semibold text-slate-800">Role Management</h1>
        <router-link
          :to="{ name: 'role-management-create' }"
          class="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-500"
        >
          Create Role
        </router-link>
      </div>

      <div v-if="loading" class="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        Loading roles…
      </div>
      <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {{ error }}
      </div>
      <div v-else class="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-slate-200 bg-slate-50">
            <tr>
              <th class="px-4 py-3 font-medium text-slate-700">Name</th>
              <th class="px-4 py-3 font-medium text-slate-700">Slug</th>
              <th class="px-4 py-3 font-medium text-slate-700">Users</th>
              <th class="px-4 py-3 font-medium text-slate-700">Description</th>
              <th class="w-24 px-4 py-3 text-right font-medium text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="role in roles"
              :key="role.id"
              class="border-b border-slate-100 hover:bg-slate-50/50"
            >
              <td class="px-4 py-3 font-medium text-slate-800">{{ role.name }}</td>
              <td class="px-4 py-3 text-slate-600">{{ role.slug }}</td>
              <td class="px-4 py-3 text-slate-600">{{ role.users_count ?? 0 }}</td>
              <td class="max-w-xs truncate px-4 py-3 text-slate-500">{{ role.description ?? '—' }}</td>
              <td class="px-4 py-3 text-right">
                <router-link
                  :to="{ name: 'role-management-edit', params: { id: role.id } }"
                  class="font-medium text-primary-600 hover:underline"
                >
                  Edit
                </router-link>
                <button
                  v-if="(role.users_count ?? 0) === 0"
                  type="button"
                  class="ml-3 font-medium text-red-600 hover:underline"
                  @click="confirmDelete(role)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="roles.length === 0" class="px-4 py-8 text-center text-slate-500">
          No roles yet. Create one to get started.
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { roleService } from '@/services/roleService'

const roles = ref([])
const loading = ref(true)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    roles.value = await roleService.list()
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load roles'
  } finally {
    loading.value = false
  }
}

function confirmDelete(role) {
  if (!window.confirm(`Delete role "${role.name}"?`)) return
  roleService.delete(role.id).then(() => load())
}

onMounted(load)
</script>
