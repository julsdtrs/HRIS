import { api } from './api'

export const roleService = {
  async list() {
    const { data } = await api.get('/roles')
    return data.data ?? data
  },
  async get(id) {
    const { data } = await api.get(`/roles/${id}`)
    return data.data ?? data
  },
  async create(payload) {
    const { data } = await api.post('/roles', payload)
    return data.data ?? data
  },
  async update(id, payload) {
    const { data } = await api.put(`/roles/${id}`, payload)
    return data.data ?? data
  },
  async delete(id) {
    await api.delete(`/roles/${id}`)
  },
}
