<template>
  <header class="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-white/80">
    <div class="flex items-center gap-4">
      <h1 class="text-lg font-semibold text-slate-800">{{ pageTitle }}</h1>
      <slot name="breadcrumb" />
    </div>
    <div class="flex items-center gap-3">
      <slot name="actions" />
      <div class="relative" ref="dropdownRef">
        <button
          type="button"
          class="flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-slate-600 hover:bg-slate-100"
          @click="open = !open"
        >
          <span class="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-medium text-primary-700">
            {{ userInitial }}
          </span>
          <span class="hidden text-sm font-medium sm:inline">{{ currentUser?.name ?? 'User' }}</span>
          <svg class="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <div
          v-show="open"
          class="absolute right-0 mt-1 w-48 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
          role="menu"
        >
          <button
            type="button"
            class="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
            @click="open = false; $router.push({ name: 'ess-profile' })"
          >
            My Profile
          </button>
          <button
            type="button"
            class="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
            @click="handleLogout"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

defineProps({
  pageTitle: { type: String, default: 'Dashboard' },
})

const router = useRouter()
const { currentUser, logout } = useAuth()
const open = ref(false)
const dropdownRef = ref(null)

const userInitial = computed(() => {
  const name = currentUser.value?.name || currentUser.value?.email || 'U'
  return name.charAt(0).toUpperCase()
})

function handleLogout() {
  open.value = false
  logout().then(() => router.push({ name: 'login' }))
}

function onClickOutside(e) {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target)) open.value = false
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>
