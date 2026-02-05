# HRIS Frontend

Vue 3 + Vite + Tailwind CSS frontend for the HRIS application. Uses Composition API and a component-based architecture, ready to connect to the Laravel backend API.

## Stack

- **Vue 3** (Composition API)
- **Vue Router** (with auth guard)
- **Pinia** (auth + menu state)
- **Tailwind CSS 4**
- **Axios** (API client, Laravel-ready)

## Commands

```bash
npm install
npm run dev    # http://localhost:5173
npm run build
npm run preview
```

## Project structure

- `src/components/layout/` – AppSidebar, AppHeader
- `src/composables/` – useAuth, useMenu, usePermissions
- `src/data/defaultMenus.js` – default menu tree (mirror in Laravel DB)
- `src/layouts/` – AuthLayout, DashboardLayout
- `src/router/` – routes + auth guard
- `src/services/` – api, authService, menuService
- `src/stores/` – auth, menu (with permissions)
- `src/types/menu.js` – ROUTE_NAMES and menu types
- `src/views/` – Login, Dashboard, ModulePage (placeholder)

## Dynamic menus & permissions

- Menus are **permission-based**: each item has a `permissions` array; the user must have at least one of these (or `*`) to see it.
- Menu data is loaded from **`GET /api/menus`** when available; otherwise the app uses `defaultMenus.js`.
- To drive menus from the database, implement in Laravel:
  - A `menus` table (or nested structure) and a `GET /api/menus` endpoint that returns the tree for the current user’s role.
  - Return the same shape as in `src/data/defaultMenus.js`: `id`, `label`, `icon`, `route`, `permissions`, `children`.

## Connecting to Laravel

1. **Auth**: Use Laravel Sanctum (or your auth). Ensure `POST /api/login` returns `{ token, user, permissions? }` and set `Authorization: Bearer <token>` (handled in `src/services/api.js`).
2. **Proxy**: In development, Vite proxies `/api` to `http://localhost:8000` (see `vite.config.js`).
3. **CORS**: Configure Laravel to allow your frontend origin and credentials.

## Demo login

If the Laravel API is not running, the app falls back to a **demo login**: any email/password will sign you in with full permissions so you can explore the UI.
