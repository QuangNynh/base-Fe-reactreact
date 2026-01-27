import DefaultLayout from '@/layout/DefaultLayout'
import Home from '@/pages/home'
import { Navigate, Outlet } from 'react-router-dom'
import ProtectedRoute from './protected-route'
import { PERMISSIONS } from '@/constants/permissions'
import UserManagement from '@/pages/user-management'

export const routers = [
  {
    element: (
      <DefaultLayout>
        <Outlet />
      </DefaultLayout>
    ),
    children: [
      {
        path: '/',
        index: true,
        element: <Home />
      },
      {
        path: 'home',
        element: (
          <ProtectedRoute roles={[PERMISSIONS.ADMIN]}>
            <Home />
          </ProtectedRoute>
        )
      },
      {
        path: '/system/user-management',
        element: (
          <ProtectedRoute roles={[PERMISSIONS.ADMIN]}>
            <UserManagement />
          </ProtectedRoute>
        )
      }
    ]
  },
  {
    path: '*',
    element: <Navigate replace to='/' />
  }
]
