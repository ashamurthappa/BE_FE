/**
 * App Routing
 * Lazy loaded routes with error boundaries
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ShimmerCard } from '@/components/ShimmerLoader';
import { Layout } from '@/components/Layout';
import { ErrorBoundary } from '@/components/ErrorBoundary';

// Lazy load pages
const HomePage = lazy(() => import('@/pages/Home'));
const ProfilePage = lazy(() => import('@/pages/Profile'));
const ProfileDetailPage = lazy(() => import('@/pages/ProfileDetail'));
const NotFoundPage = lazy(() => import('@/pages/NotFound'));

const LoadingFallback = () => (
  <div className="p-4 max-w-4xl mx-auto">
    <ShimmerCard />
    <ShimmerCard />
    <ShimmerCard />
  </div>
);

export const Router: React.FC = () => (
  <BrowserRouter>
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/profiles" element={<ProfilePage />} />
            <Route path="/profiles/:id" element={<ProfileDetailPage />} />
          </Route>

          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  </BrowserRouter>
);
