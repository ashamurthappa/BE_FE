import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Pagination Component
 */
import { useMemo } from 'react';
import { Button } from './Button';
export const Pagination = ({ currentPage, totalPages, onPageChange, maxVisiblePages = 5, disabled = false, className = '', }) => {
    const pages = useMemo(() => {
        const pageNumbers = [];
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    }, [currentPage, totalPages, maxVisiblePages]);
    return (_jsxs("div", { className: `flex items-center justify-center gap-2 flex-wrap ${className}`, children: [_jsx(Button, { variant: "secondary", size: "sm", onClick: () => onPageChange(1), disabled: disabled || currentPage === 1, "aria-label": "Go to first page", title: "First page", children: "\u00AB" }), _jsx(Button, { variant: "secondary", size: "sm", onClick: () => onPageChange(currentPage - 1), disabled: disabled || currentPage === 1, "aria-label": "Go to previous page", title: "Previous page", children: "\u2039" }), pages[0] > 1 && (_jsxs(_Fragment, { children: [_jsx(Button, { variant: "ghost", size: "sm", onClick: () => onPageChange(1), disabled: disabled, children: "1" }), pages[0] > 2 && _jsx("span", { className: "text-gray-400", children: "..." })] })), pages.map((page) => (_jsx(Button, { variant: page === currentPage ? 'primary' : 'ghost', size: "sm", onClick: () => onPageChange(page), disabled: disabled, "aria-label": `Go to page ${page}`, "aria-current": page === currentPage ? 'page' : undefined, children: page }, page))), pages[pages.length - 1] < totalPages && (_jsxs(_Fragment, { children: [pages[pages.length - 1] < totalPages - 1 && (_jsx("span", { className: "text-gray-400", children: "..." })), _jsx(Button, { variant: "ghost", size: "sm", onClick: () => onPageChange(totalPages), disabled: disabled, children: totalPages })] })), _jsx(Button, { variant: "secondary", size: "sm", onClick: () => onPageChange(currentPage + 1), disabled: disabled || currentPage === totalPages, "aria-label": "Go to next page", title: "Next page", children: "\u203A" }), _jsx(Button, { variant: "secondary", size: "sm", onClick: () => onPageChange(totalPages), disabled: disabled || currentPage === totalPages, "aria-label": "Go to last page", title: "Last page", children: "\u00BB" })] }));
};
