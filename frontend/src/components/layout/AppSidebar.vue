<template>
  <aside
    class="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-700/50 bg-slate-900 text-slate-200 transition-all duration-200"
    :class="{ 'w-20': collapsed }"
  >
    <!-- Logo -->
    <div class="flex h-16 shrink-0 items-center justify-between border-b border-slate-700/50 px-4">
      <router-link v-if="!collapsed" to="/" class="flex items-center gap-2 font-semibold text-white">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-lg text-white">H</span>
        <span>HRIS</span>
      </router-link>
      <router-link v-else to="/" class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-lg font-bold text-white">H</router-link>
      <button
        type="button"
        class="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        aria-label="Toggle sidebar"
        @click="collapsed = !collapsed"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="collapsed" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7M18 19l-7-7 7-7" />
        </svg>
      </button>
    </div>

    <!-- Menu -->
    <nav class="sidebar-scroll flex-1 overflow-y-auto py-3">
      <ul class="space-y-0.5 px-2">
        <template v-for="item in menus" :key="item.id">
          <li v-if="item.children && item.children.length">
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors"
              :class="isGroupOpen(item.id) ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'"
              @click="toggleGroup(item.id)"
            >
              <span class="shrink-0 text-lg" :title="item.label">{{ item.icon }}</span>
              <span v-if="!collapsed" class="min-w-0 flex-1 truncate">{{ item.label }}</span>
              <svg
                v-if="!collapsed"
                class="h-4 w-4 shrink-0 transition-transform"
                :class="{ 'rotate-180': isGroupOpen(item.id) }"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <ul v-if="!collapsed && isGroupOpen(item.id)" class="ml-4 mt-0.5 space-y-0.5 border-l border-slate-700/50 pl-3">
              <li v-for="child in item.children" :key="child.id">
                <router-link
                  :to="resolveRoute(child)"
                  class="block rounded-lg px-2 py-2 text-sm text-slate-400 hover:bg-slate-800/70 hover:text-white"
                  active-class="!bg-primary-600/20 !text-primary-300 border-l-2 border-primary-500 -ml-[2px] pl-[10px]"
                  :class="{ '!bg-primary-600/20 !text-primary-300 border-l-2 border-primary-500 -ml-[2px] pl-[10px]': isChildActive(child) }"
                >
                  {{ child.label }}
                </router-link>
              </li>
            </ul>
          </li>
          <li v-else>
            <router-link
              :to="resolveRoute(item)"
              class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
              :class="$route.name === item.route ? 'bg-primary-600/20 text-primary-300' : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'"
            >
              <span class="shrink-0 text-lg">{{ item.icon }}</span>
              <span v-if="!collapsed" class="truncate">{{ item.label }}</span>
            </router-link>
          </li>
        </template>
      </ul>
    </nav>

    <!-- User hint at bottom when expanded -->
    <div v-if="!collapsed" class="border-t border-slate-700/50 px-3 py-2 text-xs text-slate-500">
      Menus are permission-based
    </div>
  </aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useMenu } from '@/composables/useMenu'
import { useMenuStore } from '@/stores/menu'

const route = useRoute()
const { menus } = useMenu()
const menuStore = useMenuStore()
const collapsed = computed({
  get: () => menuStore.sidebarCollapsed,
  set: (v) => { menuStore.sidebarCollapsed = v },
})
const openGroups = ref(new Set())
/** Groups the user has explicitly collapsed (so we don't re-open them just because current route is inside). */
const closedByUser = ref(new Set())

/** Parent menu id that contains the current route (so we keep it expanded when on a submenu). */
const currentRouteParentId = computed(() => {
  const name = route.name
  if (!name) return null
  for (const item of menus.value) {
    if (!item.children?.length) continue
    const hasActiveChild = item.children.some(
      (c) => (c.route || c.id) === name
    )
    if (hasActiveChild) return item.id
  }
  return null
})

function isGroupOpen(id) {
  if (closedByUser.value.has(id)) return false
  return openGroups.value.has(id) || currentRouteParentId.value === id
}

function toggleGroup(id) {
  const currentlyOpen = isGroupOpen(id)
  if (currentlyOpen) {
    closedByUser.value = new Set(closedByUser.value).add(id)
  } else {
    const nextClosed = new Set(closedByUser.value)
    nextClosed.delete(id)
    closedByUser.value = nextClosed
    openGroups.value = new Set(openGroups.value).add(id)
  }
}

function resolveRoute(item) {
  const name = item.route || item.id
  return { name: name, params: {} }
}

/** True when current route is this submenu or a sub-route (e.g. user-accounts-edit under User Accounts). */
const isChildActive = (child) => {
  const name = route.name
  if (!name) return false
  const childRoute = child.route || child.id
  return name === childRoute || (typeof name === 'string' && name.startsWith(childRoute + '-'))
}
</script>
