<template>
  <DashboardLayout>
    <div class="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 class="text-xl font-semibold text-slate-800">{{ pageTitle }}</h1>
      <p class="mt-2 text-slate-500">This module will be implemented and connected to the Laravel API.</p>
      <p class="mt-1 text-sm text-slate-400">Route: <code class="rounded bg-slate-100 px-1">{{ $route.name }}</code></p>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

const route = useRoute()
const pageTitle = computed(() => route.meta?.title ?? route.name ?? 'Module')
</script>
