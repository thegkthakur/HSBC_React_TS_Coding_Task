import React from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { createRootRoute, createRoute, createRouter, RouterProvider, Link, Outlet, useSearch } from '@tanstack/react-router';

import ListPage from './pages/ListPage'
import CharacterPage from './pages/CharacterPage'

const queryClient = new QueryClient()

// Root route with layout
const rootRoute = createRootRoute({
  component: () => (
    <div className="container" data-testid="app-root">
      <header style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div className="header">
          <img src="https://rickandmortyapi.com/api/character/avatar/1.jpeg" alt="logo" width={44} height={44} style={{ borderRadius: 8 }} />
          <div>
            <h1 className="title" style={{ margin: 0 }}>Rick & Morty – Characters</h1>
            <small className="small">React + TypeScript + TanStack (Query / Router / Table)</small>
          </div>
        </div>
        <nav style={{ marginLeft: 'auto' }}>
          <Link to="/" search={{ page: 1 }}>Home</Link>
        </nav>
      </header>

      <Outlet />

      <footer style={{ marginTop: 18 }}>
        <small className="small">Pagination is persisted in the URL. Use the refresh button to refetch the current page.</small>
      </footer>
    </div>
  )
})

const listRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search?.page
    const parsed = typeof raw === 'string' ? parseInt(raw, 10) : typeof raw === 'number' ? raw : 1
    const page = Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 1
    return { page }
  },
  component: ListPage
})

const characterRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/character/$id',
  component: CharacterPage
})

const routeTree = rootRoute.addChildren([listRoute, characterRoute])
export const router = createRouter({ routeTree })

declare module '@tanstack/router' {
  interface Register {
    router: typeof router
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}