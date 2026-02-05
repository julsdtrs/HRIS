import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('auth_token') || null)
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const permissions = ref(JSON.parse(localStorage.getItem('permissions') || '[]'))

  const isAuthenticated = computed(() => !!token.value)
  const currentUser = computed(() => user.value)
  const userPermissions = computed(() => permissions.value)

  function setAuth(payload) {
    token.value = payload.token ?? payload.access_token ?? null
    user.value = payload.user ?? null
    permissions.value = payload.permissions ?? payload.user?.permissions ?? []
    if (token.value) localStorage.setItem('auth_token', token.value)
    else localStorage.removeItem('auth_token')
    if (user.value) localStorage.setItem('user', JSON.stringify(user.value))
    else localStorage.removeItem('user')
    if (permissions.value?.length) localStorage.setItem('permissions', JSON.stringify(permissions.value))
    else localStorage.removeItem('permissions')
  }

  function hasPermission(permission) {
    if (!permissions.value?.length) return true
    if (permissions.value.includes('*')) return true
    return permissions.value.includes(permission)
  }

  /** User can access a module if they have * or any permission for that module (e.g. leave-management.create). */
  function hasModuleAccess(moduleId) {
    if (!permissions.value?.length) return true
    if (permissions.value.includes('*')) return true
    return permissions.value.some(
      (p) => p === moduleId || (typeof p === 'string' && p.startsWith(moduleId + '.'))
    )
  }

  function hasAnyPermission(permissionList) {
    if (!Array.isArray(permissionList) || !permissionList.length) return true
    return permissionList.some((p) => {
      if (typeof p !== 'string') return false
      if (p.includes('.')) return hasPermission(p)
      return hasModuleAccess(p)
    })
  }

  async function login(credentials) {
    try {
      const data = await authService.login(credentials)
      setAuth({
        token: data.token ?? data.access_token,
        user: data.user ?? data,
        permissions: data.permissions ?? data.user?.permissions ?? ['*'],
      })
      return data
    } catch (err) {
      // Demo: when Laravel API is not available, allow login with any credentials
      if (!err.response && err.code === 'ERR_NETWORK') {
        setAuth({
          token: 'demo-token',
          user: { name: credentials.email.split('@')[0], email: credentials.email },
          permissions: ['*'],
        })
        return { user: user.value }
      }
      throw err
    }
  }

  async function logout() {
    try {
      await authService.logout()
    } finally {
      setAuth({ token: null, user: null, permissions: [] })
    }
  }

  async function fetchUser() {
    const data = await authService.me()
    setAuth({
      token: token.value,
      user: data.user ?? data,
      permissions: data.permissions ?? data.user?.permissions ?? permissions.value,
    })
    return data
  }

  return {
    token,
    user,
    permissions,
    isAuthenticated,
    currentUser,
    userPermissions,
    setAuth,
    hasPermission,
    hasModuleAccess,
    hasAnyPermission,
    login,
    logout,
    fetchUser,
  }
})
