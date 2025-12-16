import React, { lazy, Suspense } from 'react';
import { RouteObject, Navigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import AuthLayout from '@/components/layout/AuthLayout';
import Loading from '@/components/common/Loading';

// Placeholder component for unimplemented pages
const PlaceholderPage = lazy(() => import('@/components/common/EmptyState'));

const withSuspense = (Component: React.LazyExoticComponent<React.FC<any>>) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

export const routes: RouteObject[] = [
  {
    path: '/login',
    element: <AuthLayout />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: withSuspense(PlaceholderPage) },
      { path: 'leads', element: withSuspense(PlaceholderPage) },
      { path: 'leads/:id', element: withSuspense(PlaceholderPage) },
      { path: 'students', element: withSuspense(PlaceholderPage) },
      { path: 'students/:id', element: withSuspense(PlaceholderPage) },
      { path: 'courses', element: withSuspense(PlaceholderPage) },
      { path: 'courses/:id', element: withSuspense(PlaceholderPage) },
      { path: 'classes', element: withSuspense(PlaceholderPage) },
      { path: 'classes/:id', element: withSuspense(PlaceholderPage) },
      { path: 'attendance', element: withSuspense(PlaceholderPage) },
      { path: 'payments', element: withSuspense(PlaceholderPage) },
      { path: 'reports/*', element: withSuspense(PlaceholderPage) },
      { path: 'users', element: withSuspense(PlaceholderPage) },
      { path: 'users/:id', element: withSuspense(PlaceholderPage) },
      { path: 'roles', element: withSuspense(PlaceholderPage) },
      { path: 'roles/:id', element: withSuspense(PlaceholderPage) },
      { path: 'branches', element: withSuspense(PlaceholderPage) },
      { path: 'branches/:id', element: withSuspense(PlaceholderPage) },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/dashboard" replace />,
  },
];
