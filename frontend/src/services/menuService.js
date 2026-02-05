import { api } from './api'
import { defaultMenus } from '@/data/defaultMenus'

/**
 * Fetches user menus from Laravel API (role/permission based).
 * Falls back to defaultMenus when API is not ready or for demo.
 */
export async function fetchUserMenus() {
  try {
    const { data } = await api.get('/menus')
    if (data?.data && Array.isArray(data.data)) {
      return data.data
    }
    if (Array.isArray(data)) {
      return data
    }
  } catch (_) {
    // API not ready or 401 – use default menus (filtered by permissions in store)
  }
  return defaultMenus
}

export const menuService = {
  fetchUserMenus,
}
