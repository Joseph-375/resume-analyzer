import React from 'react';

/**
 * Animated loading spinner component
 * Displays during analysis processing
 */
export default function LoadingSpinner({ message = 'Analyzing resume...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-4">
      {/* Animated Spinner */}
      <div className="relative w-16 h-16">
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full border-4 border-slate-600"
          style={{
            borderTopColor: '#6366f1',
            animation: 'spin 3s linear infinite'
          }}
        />
        
        {/* Middle ring */}
        <div
          className="absolute inset-2 rounded-full border-3 border-slate-700"
          style={{
            borderRightColor: '#818cf8',
            animation: 'spin 2s linear infinite reverse'
          }}
        />
        
        {/* Inner dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Loading Message */}
      <div className="text-center space-y-2">
        <p className="text-slate-300 font-medium">{message}</p>
        <p className="text-slate-500 text-sm">
          This may take a few seconds...
        </p>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
