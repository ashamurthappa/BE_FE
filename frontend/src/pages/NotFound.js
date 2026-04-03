import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
const NotFoundPage = () => {
    return (_jsx("div", { className: "min-h-screen flex items-center justify-center", children: _jsxs("div", { className: "text-center space-y-8", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-6xl font-bold text-gray-900 dark:text-white mb-4", children: "404" }), _jsx("h2", { className: "text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-2", children: "Page Not Found" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-8", children: "The page you're looking for doesn't exist or has been moved." })] }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx(Link, { to: "/", children: _jsx(Button, { variant: "primary", size: "lg", children: "Go Home" }) }), _jsx(Link, { to: "/profiles", children: _jsx(Button, { variant: "secondary", size: "lg", children: "View Profiles" }) })] })] }) }));
};
export default NotFoundPage;
