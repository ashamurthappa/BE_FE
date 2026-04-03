import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Profile Detail Page
 */
import { useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApi } from '@/hooks';
import { profileService } from '@/services/profile.service';
import { ShimmerCard } from '@/components/ShimmerLoader';
import { Button } from '@/components/Button';
import { ResponsiveImage } from '@/components/ResponsiveImage';
const ProfileDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    if (!id) {
        return (_jsxs("div", { className: "text-center py-12", children: [_jsx("p", { className: "text-red-600 dark:text-red-400", children: "Invalid profile ID" }), _jsx(Link, { to: "/profiles", children: _jsx(Button, { className: "mt-4", children: "Back to Profiles" }) })] }));
    }
    // Fetch profile with React.memo optimization
    const fetchProfile = useCallback(() => profileService.getProfile(id), [id]);
    const { data: profile, loading, error, refetch } = useApi(fetchProfile, {
        cache: true,
    });
    if (loading) {
        return _jsx(ShimmerCard, {});
    }
    if (error) {
        return (_jsxs("div", { className: "text-center py-12", children: [_jsx("p", { className: "text-red-600 dark:text-red-400 mb-4", children: "Error loading profile" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 text-sm mb-6", children: error.message }), _jsxs("div", { className: "flex gap-4 justify-center", children: [_jsx(Button, { onClick: () => refetch(), children: "Retry" }), _jsx(Link, { to: "/profiles", children: _jsx(Button, { variant: "secondary", children: "Back to Profiles" }) })] })] }));
    }
    if (!profile) {
        return (_jsxs("div", { className: "text-center py-12", children: [_jsx("p", { className: "text-gray-600 dark:text-gray-400", children: "Profile not found" }), _jsx(Link, { to: "/profiles", children: _jsx(Button, { className: "mt-4", children: "Back to Profiles" }) })] }));
    }
    return (_jsxs("div", { className: "space-y-8", children: [_jsx(Link, { to: "/profiles", children: _jsx(Button, { variant: "secondary", children: "\u2190 Back to Profiles" }) }), _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8", children: [_jsxs("div", { className: "flex flex-col md:flex-row gap-8", children: [profile.avatar && (_jsx("div", { className: "flex-shrink-0", children: _jsx(ResponsiveImage, { src: profile.avatar, alt: `${profile.userId}'s avatar`, containerClassName: "w-32 h-32 rounded-full object-cover" }) })), _jsxs("div", { className: "flex-1", children: [_jsxs("h1", { className: "text-3xl font-bold text-gray-900 dark:text-white mb-2", children: ["Profile #", profile.id] }), _jsxs("p", { className: "text-gray-600 dark:text-gray-400 mb-4", children: ["User ID: ", profile.userId] }), _jsxs("div", { className: "space-y-4", children: [profile.bio && (_jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-gray-900 dark:text-white mb-1", children: "Bio" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: profile.bio })] })), profile.phone && (_jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-gray-900 dark:text-white mb-1", children: "Phone" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400", children: profile.phone })] })), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-gray-900 dark:text-white mb-1", children: "Theme" }), _jsx("div", { className: "inline-block px-3 py-1 rounded-full bg-blue-200 dark:bg-blue-900 text-blue-900 dark:text-blue-100 text-sm capitalize", children: profile.theme })] }), _jsxs("div", { className: "pt-4 border-t border-gray-200 dark:border-gray-700 space-y-1 text-sm text-gray-600 dark:text-gray-400", children: [_jsxs("p", { children: ["Created: ", new Date(profile.createdAt).toLocaleDateString()] }), _jsxs("p", { children: ["Updated: ", new Date(profile.updatedAt).toLocaleDateString()] })] })] })] })] }), _jsxs("div", { className: "mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex gap-4", children: [_jsx(Button, { onClick: () => navigate(`/profiles/${id}/edit`), variant: "primary", children: "Edit Profile" }), _jsx(Button, { variant: "danger", children: "Delete Profile" })] })] })] }));
};
export default ProfileDetailPage;
