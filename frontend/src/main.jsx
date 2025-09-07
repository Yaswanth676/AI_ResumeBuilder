import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'react-toastify/dist/ReactToastify.css';
import 'react-notifications/lib/notifications.css';
import Home from './home'
import Dashboard from './dashboard'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './login'
import EditResume from './dashboard/resume/[resumeid]/edit'
import View from './dashboard/resume/[resumeid]/view'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/dashboard',
        element: <ProtectedRoute><Dashboard /></ProtectedRoute>
      },
      {
        path: '/dashboard/resume/:resumeid/edit',
        element: <ProtectedRoute><EditResume /></ProtectedRoute>
      },
      {
        path: '/dashboard/resume/:resumeid/view',
        element: <ProtectedRoute><View /></ProtectedRoute>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
