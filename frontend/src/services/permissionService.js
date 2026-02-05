import { api } from './api'

export const permissionService = {
  async getModules() {
    const { data } = await api.get('/permissions')
    return data
  },
}
