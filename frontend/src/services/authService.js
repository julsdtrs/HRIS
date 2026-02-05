import { api } from './api'

/**
 * Auth API – ready for Laravel Sanctum or Laravel API auth.
 */
export const authService = {
  async login(credentials) {
    const { data } = await api.post('/login', credentials)
    return data
  },

  async logout() {
    await api.post('/logout').catch(() => {})
  },

  async me() {
    const { data } = await api.get('/me')
    return data
  },

  async refresh() {
    const { data } = await api.post('/refresh')
    return data
  },
}
