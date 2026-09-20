import { createBrowserRouter, Navigate } from 'react-router-dom';
import HomeLayout from '@/layouts/HomeLayout';
import AuthLayout from '@/layouts/AuthLayout';
import Login from '@/modules/auth/Login';
import { useAuthStore } from '@/store/auth.store';
import Dashboard from '@/Pages/Dashboard';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  return <>{children}</>;
};

const AuthRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <HomeLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '',
        element: <Dashboard />, // Use the existing App component as the home page content
      },
    ],
  },
  {
    path: '/auth',
    element: (
      <AuthRoute>
        <AuthLayout />
      </AuthRoute>
    ),
    children: [
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: '',
        element: <Navigate to="/auth/login" replace />,
      }
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />
  }
]);
