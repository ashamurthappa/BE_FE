/**
 * UI Configuration
 * Configure UI layout, themes, and behavior
 */
export const uiConfig = {
    theme: {
        default: 'light',
        enableToggle: true,
    },
    pagination: {
        defaultPageSize: 10,
        pageSizeOptions: [10, 25, 50, 100],
    },
    shimmer: {
        enabled: true,
        duration: 1500,
    },
    breakpoints: {
        mobile: 320,
        tablet: 768,
        desktop: 1024,
    },
};
