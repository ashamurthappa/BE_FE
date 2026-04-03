import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Profile List Page
 */
import React, { useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi, usePagination, useDebounce } from '@/hooks';
import { profileService } from '@/services/profile.service';
import { ShimmerTable } from '@/components/ShimmerLoader';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Pagination } from '@/components/Pagination';
import { ApiError } from '@/types/api.types';
import { useForm } from '@/hooks';
const ProfilePage = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = React.useState('');
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const { currentPage, pageSize, totalPages, setTotal, goToPage } = usePagination(10);
    const { values, setFieldValue, resetForm } = useForm({
        name: '',
        email: '',
        age: '',
        bio: '',
    });
    const [creating, setCreating] = React.useState(false);
    const [createError, setCreateError] = React.useState(null);
    const [createSuccess, setCreateSuccess] = React.useState(null);
    const [fieldErrors, setFieldErrors] = React.useState({});
    // Fetch profiles with optimized dependencies
    const fetchProfiles = useCallback(async () => {
        return profileService.getProfiles(currentPage, pageSize);
    }, [currentPage, pageSize]);
    const { data, loading, error, refetch } = useApi(fetchProfiles);
    // Update total when data changes
    useEffect(() => {
        if (data) {
            setTotal(data.total);
        }
    }, [data, setTotal]);
    const handleCreateProfile = React.useCallback(async (event) => {
        event.preventDefault();
        setCreateError(null);
        setFieldErrors({});
        setCreating(true);
        try {
            const payload = {
                name: values.name,
                email: values.email,
                bio: values.bio,
            };
            if (values.age !== '') {
                payload.age = Number(values.age);
            }
            await profileService.createProfile(payload);
            resetForm();
            goToPage(1);
            await refetch();
            setCreateSuccess('Profile saved successfully');
        }
        catch (err) {
            if (err instanceof ApiError) {
                const responseData = err.data;
                const validationErrors = responseData?.errors || [];
                if (validationErrors.length > 0) {
                    const mappedErrors = {};
                    for (const item of validationErrors) {
                        const key = item.path || item.param;
                        const message = item.msg || item.message;
                        if (key && message) {
                            mappedErrors[key] = message;
                        }
                    }
                    setFieldErrors(mappedErrors);
                }
                setCreateError(responseData?.message || responseData?.error || err.message || 'Failed to create profile');
            }
            else {
                setCreateError(err.message || 'Failed to create profile');
            }
        }
        finally {
            setCreating(false);
        }
    }, [values, resetForm, refetch, goToPage]);
    useEffect(() => {
        if (!createSuccess)
            return;
        const timer = window.setTimeout(() => setCreateSuccess(null), 2500);
        return () => window.clearTimeout(timer);
    }, [createSuccess]);
    // Handle search (refetch on search term change)
    useEffect(() => {
        refetch();
    }, [debouncedSearchTerm, refetch]);
    // Memoize filtered profiles
    const filteredProfiles = useMemo(() => {
        if (!data?.items)
            return [];
        if (!debouncedSearchTerm)
            return data.items;
        const q = debouncedSearchTerm.toLowerCase();
        return data.items.filter((profile) => {
            const p = profile;
            return ((p._id || p.id || '').toLowerCase().includes(q) ||
                (p.name || '').toLowerCase().includes(q) ||
                (p.email || '').toLowerCase().includes(q) ||
                (p.bio || '').toLowerCase().includes(q));
        });
    }, [data?.items, debouncedSearchTerm]);
    if (error) {
        return (_jsxs("div", { className: "text-center py-12", children: [_jsx("p", { className: "text-red-600 dark:text-red-400 mb-4", children: "Error loading profiles" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 text-sm mb-6", children: error.message }), _jsx(Button, { onClick: () => refetch(), children: "Retry" })] }));
    }
    return (_jsxs("div", { className: "space-y-6 relative", children: [createSuccess && (_jsx("div", { className: "fixed top-5 right-5 z-50 rounded-xl bg-emerald-600 text-white px-4 py-3 shadow-lg animate-pulse", children: createSuccess })), _jsxs("div", { className: "rounded-2xl border border-gray-200 dark:border-gray-700 bg-gradient-to-r from-cyan-100/70 to-orange-100/50 dark:from-gray-800 dark:to-gray-900 p-6", children: [_jsx("h1", { className: "text-3xl font-black text-gray-900 dark:text-white mb-2", children: "Profiles Studio" }), _jsx("p", { className: "text-gray-700 dark:text-gray-300", children: "Create, search, and view profiles with instant feedback." })] }), _jsxs("section", { className: "bg-white/90 dark:bg-gray-800/90 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm", children: [_jsx("h2", { className: "text-xl font-semibold text-gray-900 dark:text-white mb-4", children: "Add New Profile" }), _jsxs("form", { onSubmit: handleCreateProfile, className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [_jsx(Input, { label: "Name", value: values.name, required: true, error: fieldErrors.name, onChange: (e) => setFieldValue('name', e.target.value) }), _jsx(Input, { label: "Email", value: values.email, required: true, validation: "email", error: fieldErrors.email, onChange: (e) => setFieldValue('email', e.target.value) }), _jsx(Input, { label: "Age", value: values.age, error: fieldErrors.age, onChange: (e) => setFieldValue('age', e.target.value), type: "number" }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("label", { className: "block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300", children: "Bio" }), _jsx("textarea", { value: values.bio, onChange: (e) => setFieldValue('bio', e.target.value), className: "w-full p-2 border rounded-lg dark:bg-gray-900 dark:text-white border-gray-300 dark:border-gray-700", rows: 3 }), fieldErrors.bio && _jsx("p", { className: "text-sm text-red-600 dark:text-red-400 mt-1", children: fieldErrors.bio })] }), _jsxs("div", { className: "md:col-span-2 space-y-2", children: [_jsx(Button, { type: "submit", isLoading: creating, variant: "primary", children: creating ? 'Creating...' : 'Create Profile' }), createError && _jsx("p", { className: "text-sm text-red-600 dark:text-red-400", children: createError })] })] })] }), _jsx(Input, { type: "search", placeholder: "Search profiles...", value: searchTerm, onChange: (e) => setSearchTerm(e.currentTarget.value), icon: "\uD83D\uDD0D", containerClassName: "max-w-md" }), loading ? (_jsx(ShimmerTable, { rows: 5, columns: 4 })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm", children: _jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-gray-100 dark:bg-gray-800", children: _jsxs("tr", { children: [_jsx("th", { className: "px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white", children: "ID" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white", children: "Name / Email" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white", children: "Bio" }), _jsx("th", { className: "px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white", children: "Actions" })] }) }), _jsx("tbody", { className: "divide-y divide-gray-200 dark:divide-gray-700", children: filteredProfiles.length > 0 ? (filteredProfiles.map((profile) => {
                                        const p = profile;
                                        const profileId = p._id || p.id || '';
                                        return (_jsxs("tr", { className: "hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors", children: [_jsx("td", { className: "px-6 py-4 text-sm text-gray-900 dark:text-white", children: profileId || 'N/A' }), _jsx("td", { className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400", children: p.name ? `${p.name}${p.email ? ` (${p.email})` : ''}` : p.email || 'N/A' }), _jsx("td", { className: "px-6 py-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate", children: profile.bio || 'N/A' }), _jsx("td", { className: "px-6 py-4", children: _jsx(Button, { size: "sm", variant: "ghost", onClick: () => profileId && navigate(`/profiles/${profileId}`), children: "View" }) })] }, profileId));
                                    })) : (_jsx("tr", { children: _jsx("td", { colSpan: 4, className: "px-6 py-8 text-center text-gray-600 dark:text-gray-400", children: "No profiles found" }) })) })] }) }), totalPages > 1 && (_jsx(Pagination, { currentPage: currentPage, totalPages: totalPages, onPageChange: goToPage, className: "mt-6" }))] }))] }));
};
export default ProfilePage;
