import { api } from './api'

/**
 * User accounts API. Uses same response shape as backend: { data } or paginated { data, meta }.
 */
export const userService = {
  async list(params = {}) {
    const { data } = await api.get('/users', { params })
    return data
  },

  async get(id) {
    const { data } = await api.get(`/users/${id}`)
    return data.data ?? data
  },

  async create(payload) {
    const { data } = await api.post('/users', payload)
    return data.data ?? data
  },

  async update(id, payload) {
    const { data } = await api.put(`/users/${id}`, payload)
    return data.data ?? data
  },

  async delete(id) {
    await api.delete(`/users/${id}`)
  },
}
