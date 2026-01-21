import DefaultLayout from '@/layout/DefaultLayout'
import Home from '@/pages/home'
import { Navigate, Outlet } from 'react-router-dom'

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
      }
    ]
  },
  {
    path: '*',
    element: <Navigate replace to='/' />
  }
]
