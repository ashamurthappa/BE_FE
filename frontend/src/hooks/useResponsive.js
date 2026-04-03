/**
 * useResponsive - Detect responsive breakpoints
 */
import { useState, useEffect } from 'react';
import { uiConfig } from '@/config/ui.config';
export const useResponsive = () => {
    const [responsive, setResponsive] = useState({
        isMobile: true,
        isTablet: false,
        isDesktop: false,
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
    });
    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            setResponsive({
                width,
                isMobile: width < uiConfig.breakpoints.tablet,
                isTablet: width >= uiConfig.breakpoints.tablet && width < uiConfig.breakpoints.desktop,
                isDesktop: width >= uiConfig.breakpoints.desktop,
            });
        };
        handleResize(); // Call once to initialize
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return responsive;
};
