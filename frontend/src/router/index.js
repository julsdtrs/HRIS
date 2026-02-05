import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ROUTE_NAMES } from '@/types/menu'
import Login from '@/views/auth/Login.vue'
import Dashboard from '@/views/Dashboard.vue'
import ModulePage from '@/views/ModulePage.vue'

const routeNamesList = Object.values(ROUTE_NAMES).filter((n) => n !== ROUTE_NAMES.LOGIN && n !== ROUTE_NAMES.DASHBOARD)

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
