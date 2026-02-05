<template>
  <DashboardLayout>
    <div class="space-y-6">
      <div class="flex items-center gap-4">
        <router-link
          :to="{ name: 'role-management' }"
          class="text-slate-500 hover:text-slate-700"
          aria-label="Back"
        >
          <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </router-link>
        <h1 class="text-xl font-semibold text-slate-800">{{ isEdit ? 'Edit Role' : 'Create Role' }}</h1>
      </div>

      <form class="space-y-6" @submit.prevent="onSubmit">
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
                class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                placeholder="e.g. HR Manager"
              />
              <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ Array.isArray(errors.name) ? errors.name[0] : errors.name }}</p>
            </div>
            <div>
              <label for="slug" class="mb-1 block text-sm font-medium text-slate-700">Slug</label>
              <input
                id="slug"
                v-model="form.slug"
                type="text"
                required
                :readonly="isEdit"
                class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 disabled:bg-slate-100"
                placeholder="e.g. hr-manager"
              />
              <p v-if="errors.slug" class="mt-1 text-sm text-red-600">{{ Array.isArray(errors.slug) ? errors.slug[0] : errors.slug }}</p>
            </div>
          </div>
          <div class="mt-4">
            <label for="description" class="mb-1 block text-sm font-medium text-slate-700">Description</label>
            <textarea
              id="description"
              v-model="form.description"
              rows="2"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              placeholder="Optional description"
            />
          </div>
        </div>

        <div v-if="modulesLoading" class="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          Loading permissions…
        </div>
        <PermissionMatrix
          v-else
          v-model="form.permission_ids"
          :sections="sections"
          :actions="actions"
        />

        <div class="flex gap-3">
          <button
            type="submit"
            :disabled="saving"
            class="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-primary-500 disabled:opacity-60"
          >
            {{ saving ? 'Saving…' : (isEdit ? 'Update Role' : 'Create Role') }}
          </button>
          <router-link
            :to="{ name: 'role-management' }"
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
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import PermissionMatrix from '@/components/roles/PermissionMatrix.vue'
import { roleService } from '@/services/roleService'
import { permissionService } from '@/services/permissionService'

const route = useRoute()
const router = useRouter()
const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  slug: '',
  description: '',
  permission_ids: [],
})
const errors = reactive({})
const saving = ref(false)
const sections = ref([])
const actions = ref(['create', 'read', 'update', 'delete'])
const modulesLoading = ref(true)

watch(
  () => form.name,
  (name) => {
    if (!isEdit.value && !form.slug) {
      form.slug = (name || '').toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
    }
  }
)

onMounted(async () => {
  try {
    const res = await permissionService.getModules()
    sections.value = res.data ?? res.sections ?? []
    actions.value = res.actions ?? ['create', 'read', 'update', 'delete']
  } finally {
    modulesLoading.value = false
  }
  if (isEdit.value) {
    const role = await roleService.get(route.params.id)
    form.name = role.name
    form.slug = role.slug
    form.description = role.description ?? ''
    form.permission_ids = (role.permissions || []).map((p) => p.id)
  }
})

async function onSubmit() {
  Object.keys(errors).forEach((k) => delete errors[k])
  saving.value = true
  try {
    if (isEdit.value) {
      await roleService.update(route.params.id, {
        name: form.name,
        slug: form.slug,
        description: form.description,
        permission_ids: form.permission_ids,
      })
      router.push({ name: 'role-management' })
    } else {
      await roleService.create({
        name: form.name,
        slug: form.slug,
        description: form.description,
        permission_ids: form.permission_ids,
      })
      router.push({ name: 'role-management' })
    }
  } catch (e) {
    const msg = e.response?.data
    if (e.response?.status === 422 && msg?.errors) {
      Object.keys(msg.errors).forEach((k) => {
        errors[k] = msg.errors[k]
      })
    } else {
      errors._ = e.response?.data?.message || e.message || 'Request failed'
    }
  } finally {
    saving.value = false
  }
}
</script>
