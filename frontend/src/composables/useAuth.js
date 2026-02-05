import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

export function useAuth() {
  const store = useAuthStore()
  const { isAuthenticated, currentUser, userPermissions } = storeToRefs(store)
  return {
    ...store,
    isAuthenticated,
    currentUser,
    userPermissions,
  }
}
