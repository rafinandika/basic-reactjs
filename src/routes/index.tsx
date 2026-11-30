
import { createBrowserRouter } from 'react-router-dom'

import MainLayout from '@/layouts/main-layout'
import HomePage from '@/pages/home'
import NotFoundPage from '@/pages/not-found'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

export default router
