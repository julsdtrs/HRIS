<template>
  <div class="rounded-xl border border-slate-200 bg-white shadow-sm">
    <div class="border-b border-slate-200 bg-slate-50 px-4 py-3">
      <h3 class="text-sm font-semibold text-slate-800">Module & submodule permissions</h3>
      <p class="mt-0.5 text-xs text-slate-500">Select Create, Read, Update, Delete per module and submodule for this role.</p>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full min-w-[600px] text-left text-sm">
        <thead>
          <tr class="border-b border-slate-200 bg-slate-50/80">
            <th class="px-4 py-3 font-medium text-slate-700">Section / Submodule</th>
            <th class="w-24 px-2 py-3 text-center font-medium text-slate-700">Create</th>
            <th class="w-24 px-2 py-3 text-center font-medium text-slate-700">Read</th>
            <th class="w-24 px-2 py-3 text-center font-medium text-slate-700">Update</th>
            <th class="w-24 px-2 py-3 text-center font-medium text-slate-700">Delete</th>
            <th class="w-28 px-2 py-3 text-center font-medium text-slate-700">All</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="section in sections" :key="section.id">
            <tr
              v-for="(item, idx) in section.items"
              :key="item.id"
              class="border-b border-slate-100 hover:bg-slate-50/50"
              :class="{ 'bg-slate-50/30': idx === 0 && section.items.length > 1 }"
            >
              <td class="px-4 py-2.5 font-medium text-slate-800" :class="{ 'pl-8': idx > 0 }">
                <span v-if="idx === 0 && section.items.length === 1">{{ formatLabel(item.label) }}</span>
                <span v-else-if="idx === 0" class="text-slate-600">{{ formatLabel(section.label) }}</span>
                <span v-else class="text-slate-700">{{ formatLabel(item.label) }}</span>
              </td>
              <td v-for="action in actions" :key="action" class="px-2 py-2 text-center">
                <label class="inline-flex cursor-pointer items-center justify-center">
                  <input
                    type="checkbox"
                    :checked="isChecked(item, action)"
                    class="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                    @change="toggle(item, action, $event.target.checked)"
                  />
                </label>
              </td>
              <td class="px-2 py-2 text-center">
                <button
                  type="button"
                  class="text-xs font-medium text-primary-600 hover:underline"
                  @click="toggleItemAll(item, !isItemAllChecked(item))"
                >
                  {{ isItemAllChecked(item) ? 'Clear' : 'All' }}
                </button>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  /** API response: { data: sections, actions }. Each section has id, label, items: [{ id, label, permissions }] */
  sections: { type: Array, default: () => [] },
  actions: { type: Array, default: () => ['create', 'read', 'update', 'delete'] },
  modelValue: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue'])

const selectedIds = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v),
})

function permissionIdFor(item, action) {
  const p = item.permissions?.find((perm) => perm.action === action)
  return p?.id
}

function isChecked(item, action) {
  const id = permissionIdFor(item, action)
  return id != null && selectedIds.value.includes(id)
}

function toggle(item, action, checked) {
  const id = permissionIdFor(item, action)
  if (id == null) return
  const next = checked
    ? [...selectedIds.value, id]
    : selectedIds.value.filter((x) => x !== id)
  emit('update:modelValue', next)
}

function isItemAllChecked(item) {
  const ids = (item.permissions || []).map((p) => p.id).filter(Boolean)
  return ids.length > 0 && ids.every((id) => selectedIds.value.includes(id))
}

function toggleItemAll(item, checked) {
  const ids = (item.permissions || []).map((p) => p.id).filter(Boolean)
  const next = checked
    ? [...new Set([...selectedIds.value, ...ids])]
    : selectedIds.value.filter((id) => !ids.includes(id))
  emit('update:modelValue', next)
}

function formatLabel(label) {
  if (!label) return ''
  return label.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}
</script>
