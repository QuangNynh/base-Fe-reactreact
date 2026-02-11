import { PERMISSIONS } from '@/constants/permissions'
import DefaultLayout from '@/layout/DefaultLayout'
import UserManagement from '@/pages/user-management'
import YouTubeTranscript from '@/pages/youtube-transcript'
import { Navigate, Outlet } from 'react-router-dom'
import ProtectedRoute from './protected-route'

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
        element: <YouTubeTranscript />
      },
      {
        path: 'home',
        element: (
          <ProtectedRoute roles={[PERMISSIONS.ADMIN]}>
            <YouTubeTranscript />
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
