import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Responsive Image Component
 * Supports lazy loading and image optimization
 */
import React from 'react';
export const ResponsiveImage = ({ src, alt, fallbackSrc = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23ddd" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="48" fill="%23999"%3EImage%3C/text%3E%3C/svg%3E', containerClassName = 'max-w-full h-auto rounded-lg shadow-md', lazy = true, onError, ...props }) => {
    const [imageSrc, setImageSrc] = React.useState(src);
    const [hasError, setHasError] = React.useState(false);
    const handleError = (e) => {
        if (!hasError) {
            setHasError(true);
            setImageSrc(fallbackSrc);
            onError?.(e);
        }
    };
    return (_jsx("img", { src: imageSrc, alt: alt, loading: lazy ? 'lazy' : 'eager', onError: handleError, className: containerClassName, ...props }));
};
