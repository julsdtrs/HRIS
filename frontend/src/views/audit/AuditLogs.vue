<template>
  <DashboardLayout>
    <div class="space-y-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 class="text-xl font-semibold text-slate-800">Audit Logs</h1>
      </div>

      <!-- Filters -->
      <div class="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label for="filter-action" class="mb-1 block text-sm font-medium text-slate-700">Action</label>
            <select
              id="filter-action"
              v-model="filters.action"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="">All</option>
              <option v-for="a in filterOptions.actions" :key="a.value" :value="a.value">{{ a.label }}</option>
            </select>
          </div>
          <div>
            <label for="filter-type" class="mb-1 block text-sm font-medium text-slate-700">Module</label>
            <select
              id="filter-type"
              v-model="filters.auditable_type"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="">All</option>
              <option v-for="t in filterOptions.auditable_types" :key="t.value" :value="t.value">{{ t.label }}</option>
            </select>
          </div>
          <div>
            <label for="filter-user" class="mb-1 block text-sm font-medium text-slate-700">User</label>
            <select
              id="filter-user"
              v-model="filters.user_id"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="">All</option>
              <option v-for="u in users" :key="u.id" :value="u.id">{{ u.name }} ({{ u.email }})</option>
            </select>
          </div>
          <div>
            <label for="filter-date-from" class="mb-1 block text-sm font-medium text-slate-700">From date</label>
            <input
              id="filter-date-from"
              v-model="filters.date_from"
              type="date"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div>
            <label for="filter-date-to" class="mb-1 block text-sm font-medium text-slate-700">To date</label>
            <input
              id="filter-date-to"
              v-model="filters.date_to"
              type="date"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>
          <div class="flex items-end gap-2">
            <button
              type="button"
              class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-500"
              @click="applyFilters"
            >
              Apply
            </button>
            <button
              type="button"
              class="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              @click="clearFilters"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div v-if="loading" class="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
        Loading audit logs…
      </div>
      <div v-else-if="error" class="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {{ error }}
      </div>
      <div v-else class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full min-w-[800px] text-left text-sm">
            <thead class="border-b border-slate-200 bg-slate-50">
              <tr>
                <th class="px-4 py-3 font-medium text-slate-700">Date / Time</th>
                <th class="px-4 py-3 font-medium text-slate-700">User</th>
                <th class="px-4 py-3 font-medium text-slate-700">Action</th>
                <th class="px-4 py-3 font-medium text-slate-700">Module</th>
                <th class="px-4 py-3 font-medium text-slate-700">Record ID</th>
                <th class="px-4 py-3 font-medium text-slate-700">From</th>
                <th class="px-4 py-3 font-medium text-slate-700">To</th>
                <th class="px-4 py-3 font-medium text-slate-700">IP</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="log in logs"
                :key="log.id"
                class="border-b border-slate-100 hover:bg-slate-50/50"
              >
                <td class="whitespace-nowrap px-4 py-3 text-slate-600">
                  {{ formatDateTime(log.created_at) }}
                </td>
                <td class="px-4 py-3 text-slate-700">
                  <span v-if="log.user">{{ log.user.name }}</span>
                  <span v-else class="text-slate-400">—</span>
                </td>
                <td class="px-4 py-3">
                  <span
                    class="rounded-full px-2 py-0.5 text-xs font-medium"
                    :class="actionClass(log.action)"
                  >
                    {{ log.action }}
                  </span>
                </td>
                <td class="px-4 py-3 text-slate-600">{{ log.auditable_type_label || log.auditable_type }}</td>
                <td class="px-4 py-3 font-mono text-slate-600">{{ log.auditable_id }}</td>
                <td class="max-w-[200px] px-4 py-3">
                  <span class="block truncate text-slate-600" :title="valuesSummary(log.old_values)">
                    {{ valuesSummary(log.old_values) || '—' }}
                  </span>
                </td>
                <td class="max-w-[200px] px-4 py-3">
                  <span class="block truncate text-slate-600" :title="valuesSummary(log.new_values)">
                    {{ valuesSummary(log.new_values) || '—' }}
                  </span>
                </td>
                <td class="px-4 py-3 text-slate-500">{{ log.ip_address || '—' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-if="logs.length === 0" class="px-4 py-8 text-center text-slate-500">
          No audit logs match your filters.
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
import { ref, reactive, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import { auditLogService } from '@/services/auditLogService'
import { userService } from '@/services/userService'

const logs = ref([])
const meta = ref(null)
const loading = ref(true)
const error = ref('')
const users = ref([])
const filterOptions = ref({ actions: [], auditable_types: [] })

const filters = reactive({
  action: '',
  auditable_type: '',
  user_id: '',
  date_from: '',
  date_to: '',
})

function formatDateTime(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
    dateStyle: 'short',
    timeStyle: 'medium',
  })
}

function valuesSummary(values) {
  if (!values || typeof values !== 'object') return ''
  const parts = Object.entries(values).map(([k, v]) => {
    const val = v === null || v === undefined ? 'null' : String(v)
    return `${k}: ${val.length > 20 ? val.slice(0, 20) + '…' : val}`
  })
  return parts.join('; ') || ''
}

function actionClass(action) {
  switch (action) {
    case 'created':
      return 'bg-emerald-100 text-emerald-800'
    case 'updated':
      return 'bg-amber-100 text-amber-800'
    case 'deleted':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-slate-100 text-slate-700'
  }
}

function buildParams(page = 1) {
  const params = { page, per_page: 15 }
  if (filters.action) params.action = filters.action
  if (filters.auditable_type) params.auditable_type = filters.auditable_type
  if (filters.user_id) params.user_id = filters.user_id
  if (filters.date_from) params.date_from = filters.date_from
  if (filters.date_to) params.date_to = filters.date_to
  return params
}

async function load(page = 1) {
  loading.value = true
  error.value = ''
  try {
    const res = await auditLogService.list(buildParams(page))
    logs.value = res.data ?? []
    meta.value = res.meta ?? null
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load audit logs'
  } finally {
    loading.value = false
  }
}

function applyFilters() {
  load(1)
}

function clearFilters() {
  filters.action = ''
  filters.auditable_type = ''
  filters.user_id = ''
  filters.date_from = ''
  filters.date_to = ''
  load(1)
}

onMounted(async () => {
  try {
    const [opts, userList] = await Promise.all([
      auditLogService.getFilters(),
      userService.list({ per_page: 500 }),
    ])
    filterOptions.value = opts
    users.value = Array.isArray(userList.data) ? userList.data : []
  } catch (e) {
    console.error('Failed to load filter options', e)
  }
  await load()
})
</script>
