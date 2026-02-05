<template>
  <div class="flex min-h-screen bg-slate-50">
    <AppSidebar />
    <div class="flex flex-1 flex-col pl-64 transition-[margin] duration-200" :class="{ 'pl-20': sidebarCollapsed }">
      <AppHeader :page-title="pageTitle">
        <template #breadcrumb>
          <nav v-if="breadcrumbs.length" class="flex items-center gap-1 text-sm text-slate-500">
            <template v-for="(crumb, i) in breadcrumbs" :key="crumb.name">
              <router-link v-if="crumb.route" :to="crumb.route" class="hover:text-primary-600">{{ crumb.label }}</router-link>
              <span v-else class="text-slate-700">{{ crumb.label }}</span>
              <span v-if="i < breadcrumbs.length - 1" class="text-slate-400">/</span>
            </template>
          </nav>
        </template>
      </AppHeader>
      <main class="flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMenuStore } from '@/stores/menu'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'

const menuStore = useMenuStore()
const sidebarCollapsed = computed(() => menuStore.sidebarCollapsed)

const route = useRoute()
const pageTitle = computed(() => route.meta?.title ?? 'Dashboard')
const breadcrumbs = computed(() => route.meta?.breadcrumbs ?? [])
</script>
