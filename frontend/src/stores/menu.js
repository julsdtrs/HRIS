import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchUserMenus } from '@/services/menuService'
import { useAuthStore } from '@/stores/auth'

export const useMenuStore = defineStore('menu', () => {
  const items = ref([])
  const loaded = ref(false)
  const sidebarCollapsed = ref(false)

  const authStore = useAuthStore()

  function canAccessMenu(menuItem) {
    const perms = menuItem.permissions
    if (!perms || !Array.isArray(perms) || perms.length === 0) return true
    return authStore.hasAnyPermission(perms)
  }

  function filterByPermission(menuList) {
    return menuList
      .filter((item) => canAccessMenu(item))
      .map((item) => {
        if (!item.children || !item.children.length) return item
        const filteredChildren = filterByPermission(item.children)
        if (filteredChildren.length === 0 && !item.route) return null
        return { ...item, children: filteredChildren }
      })
      .filter(Boolean)
  }

  const visibleMenus = computed(() => filterByPermission(items.value))

  async function loadMenus() {
    if (loaded.value) return items.value
    const raw = await fetchUserMenus()
    items.value = Array.isArray(raw) ? raw : []
    loaded.value = true
    return items.value
  }

  function reset() {
    items.value = []
    loaded.value = false
  }

  return {
    items,
    loaded,
    visibleMenus,
    sidebarCollapsed,
    canAccessMenu,
    loadMenus,
    reset,
  }
})
