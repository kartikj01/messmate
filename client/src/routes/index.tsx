import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { ProtectedRoute, AdminRoute } from './ProtectedRoute';

const Home = lazy(() => import('@/pages/Home'));
const Login = lazy(() => import('@/pages/Login'));
const Signup = lazy(() => import('@/pages/Signup'));
const Reviews = lazy(() => import('@/pages/Reviews'));
const Complaints = lazy(() => import('@/pages/Complaints'));
const Menu = lazy(() => import('@/pages/Menu'));
const Hygiene = lazy(() => import('@/pages/Hygiene'));
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const Loading = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-saffron-200 border-t-saffron-500 rounded-full animate-spin" />
  </div>
);

const withSuspense = (Component: React.LazyExoticComponent<any>) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(Home) },
      { path: 'reviews', element: withSuspense(Reviews) },
      { path: 'complaints', element: withSuspense(Complaints) },
      { path: 'menu', element: withSuspense(Menu) },
      { path: 'hygiene', element: withSuspense(Hygiene) },
      {
        path: 'admin',
        element: <AdminRoute>{withSuspense(AdminDashboard)}</AdminRoute>,
      },
      { path: '*', element: withSuspense(NotFound) },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: 'login', element: withSuspense(Login) },
      { path: 'signup', element: withSuspense(Signup) },
    ],
  },
]);
