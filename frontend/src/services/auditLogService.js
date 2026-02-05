import { api } from './api'

/**
 * Audit logs API. List supports: action, auditable_type, user_id, date_from, date_to, per_page, page.
 */
export const auditLogService = {
  async list(params = {}) {
    const { data } = await api.get('/audit-logs', { params })
    return data
  },

  async getFilters() {
    const { data } = await api.get('/audit-logs/filters')
    return data
  },
}
