import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * App Routing
 * Lazy loaded routes with error boundaries
 */
import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ShimmerCard } from '@/components/ShimmerLoader';
import { Layout } from '@/components/Layout';
import { ErrorBoundary } from '@/components/ErrorBoundary';
// Lazy load pages
const HomePage = lazy(() => import('@/pages/Home'));
const ProfilePage = lazy(() => import('@/pages/Profile'));
const ProfileDetailPage = lazy(() => import('@/pages/ProfileDetail'));
const NotFoundPage = lazy(() => import('@/pages/NotFound'));
const LoadingFallback = () => (_jsxs("div", { className: "p-4 max-w-4xl mx-auto", children: [_jsx(ShimmerCard, {}), _jsx(ShimmerCard, {}), _jsx(ShimmerCard, {})] }));
export const Router = () => (_jsx(BrowserRouter, { children: _jsx(ErrorBoundary, { children: _jsx(Suspense, { fallback: _jsx(LoadingFallback, {}), children: _jsxs(Routes, { children: [_jsxs(Route, { element: _jsx(Layout, {}), children: [_jsx(Route, { path: "/", element: _jsx(HomePage, {}) }), _jsx(Route, { path: "/profiles", element: _jsx(ProfilePage, {}) }), _jsx(Route, { path: "/profiles/:id", element: _jsx(ProfileDetailPage, {}) })] }), _jsx(Route, { path: "/404", element: _jsx(NotFoundPage, {}) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/404", replace: true }) })] }) }) }) }));
