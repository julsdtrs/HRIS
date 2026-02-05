import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMenuStore } from '@/stores/menu'

export function useMenu() {
  const store = useMenuStore()
  const { visibleMenus, loaded } = storeToRefs(store)

  onMounted(() => {
    if (!loaded.value) store.loadMenus()
  })

  return {
    menus: visibleMenus,
    loaded,
    loadMenus: store.loadMenus,
    canAccessMenu: store.canAccessMenu,
  }
}
