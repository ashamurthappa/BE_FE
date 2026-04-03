/**
 * Shimmer/Skeleton Loading Component
 */

import React from 'react';

interface ShimmerProps {
  count?: number;
  height?: number;
  width?: string;
  borderRadius?: number;
  className?: string;
}

export const ShimmerLoader: React.FC<ShimmerProps> = ({
  count = 3,
  height = 20,
  width = '100%',
  borderRadius = 4,
  className = '',
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 bg-200% animate-shimmer"
          style={{
            height: `${height}px`,
            width: width,
            borderRadius: `${borderRadius}px`,
            backgroundSize: '200% 100%',
            animation: 'shimmer 2s infinite',
          }}
        />
      ))}
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
};

interface ShimmerTableProps {
  rows?: number;
  columns?: number;
}

export const ShimmerTable: React.FC<ShimmerTableProps> = ({ rows = 5, columns = 4 }) => {
  return (
    <div className="w-full space-y-4">
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div key={rowIdx} className="flex gap-4">
          {Array.from({ length: columns }).map((_, colIdx) => (
            <div
              key={colIdx}
              className="animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 flex-1 h-12"
              style={{
                borderRadius: '4px',
                backgroundSize: '200% 100%',
                animation: 'shimmer 2s infinite',
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export const ShimmerCard: React.FC = () => {
  return (
    <div className="animate-pulse bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4">
      <div
        className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 h-4 w-3/4"
        style={{
          borderRadius: '4px',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite',
        }}
      />
      <div
        className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 h-3 w-full"
        style={{
          borderRadius: '4px',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite',
        }}
      />
      <div
        className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 h-3 w-5/6"
        style={{
          borderRadius: '4px',
          backgroundSize: '200% 100%',
          animation: 'shimmer 2s infinite',
        }}
      />
    </div>
  );
};
