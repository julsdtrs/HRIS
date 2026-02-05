import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ROUTE_NAMES } from '@/types/menu'
import Login from '@/views/auth/Login.vue'
import Dashboard from '@/views/Dashboard.vue'
import ModulePage from '@/views/ModulePage.vue'
import RoleList from '@/views/roles/RoleList.vue'
import RoleForm from '@/views/roles/RoleForm.vue'
import UserList from '@/views/users/UserList.vue'
import UserForm from '@/views/users/UserForm.vue'
import AuditLogs from '@/views/audit/AuditLogs.vue'

const routeNamesList = Object.values(ROUTE_NAMES).filter(
  (n) =>
    n !== ROUTE_NAMES.LOGIN &&
    n !== ROUTE_NAMES.DASHBOARD &&
    n !== ROUTE_NAMES.ROLE_MANAGEMENT &&
    n !== ROUTE_NAMES.USER_ACCOUNTS &&
    n !== ROUTE_NAMES.AUDIT_LOGS
)

const routes = [
  {
    path: '/login',
    name: ROUTE_NAMES.LOGIN,
    component: Login,
    meta: { layout: 'auth', public: true },
  },
  {
    path: '/',
    name: ROUTE_NAMES.DASHBOARD,
    component: Dashboard,
    meta: { title: 'Dashboard', layout: 'dashboard' },
  },
  {
    path: '/role-management',
    name: ROUTE_NAMES.ROLE_MANAGEMENT,
    component: RoleList,
    meta: { title: 'Role Management', layout: 'dashboard' },
  },
  {
    path: '/role-management/create',
    name: 'role-management-create',
    component: RoleForm,
    meta: { title: 'Create Role', layout: 'dashboard' },
  },
  {
    path: '/role-management/:id',
    name: 'role-management-edit',
    component: RoleForm,
    meta: { title: 'Edit Role', layout: 'dashboard' },
  },
  {
    path: '/user-accounts',
    name: ROUTE_NAMES.USER_ACCOUNTS,
    component: UserList,
    meta: { title: 'User Accounts', layout: 'dashboard' },
  },
  {
    path: '/user-accounts/create',
    name: 'user-accounts-create',
    component: UserForm,
    meta: { title: 'Add User', layout: 'dashboard' },
  },
  {
    path: '/user-accounts/:id',
    name: 'user-accounts-edit',
    component: UserForm,
    meta: { title: 'Edit User', layout: 'dashboard' },
  },
  {
    path: '/audit-logs',
    name: ROUTE_NAMES.AUDIT_LOGS,
    component: AuditLogs,
    meta: { title: 'Audit Logs', layout: 'dashboard' },
  },
  ...routeNamesList.map((name) => ({
    path: '/' + name,
    name,
    component: ModulePage,
    meta: { title: formatTitle(name), layout: 'dashboard' },
  })),
]

function formatTitle(name) {
  return name
    .split(/[-/]/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to, _from, next) => {
  const authStore = useAuthStore()
  const isPublic = to.meta?.public === true

  if (isPublic && authStore.isAuthenticated && to.name === ROUTE_NAMES.LOGIN) {
    return next({ name: ROUTE_NAMES.DASHBOARD })
  }
  if (!isPublic && !authStore.isAuthenticated) {
    return next({ name: ROUTE_NAMES.LOGIN, query: { redirect: to.fullPath } })
  }
  next()
})

export default router
