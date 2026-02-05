import { useAuthStore } from '@/stores/auth'

export function usePermissions() {
  const authStore = useAuthStore()
  return {
    hasPermission: (permission) => authStore.hasPermission(permission),
    hasAnyPermission: (list) => authStore.hasAnyPermission(list),
  }
}
