/**
 * UI Configuration
 * Configure UI layout, themes, and behavior
 */

export interface UIConfig {
  theme: {
    default: 'light' | 'dark';
    enableToggle: boolean;
  };
  pagination: {
    defaultPageSize: number;
    pageSizeOptions: number[];
  };
  shimmer: {
    enabled: boolean;
    duration: number; // in ms
  };
  breakpoints: {
    mobile: number;
    tablet: number;
    desktop: number;
  };
}

export const uiConfig: UIConfig = {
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
