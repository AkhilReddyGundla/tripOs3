import React from 'react';

export default function Header({ healthStatus }) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10 border-b border-travel-sky/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-travel-teal flex items-center gap-2">
            <span role="img" aria-label="airplane">✈️</span> TripOS
          </h1>
          <p className="text-sm text-travel-coral font-medium mt-1">
            Dynamic Travel Planning & Experience Engine
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-travel-cream px-3 py-1.5 rounded-full border border-travel-sky/30">
          <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">API Status:</span>
          {healthStatus.loading ? (
            <div className="animate-spin h-3 w-3 border-2 border-travel-teal border-t-transparent rounded-full" aria-label="Loading status"></div>
          ) : healthStatus.error ? (
            <span className="flex items-center gap-1 text-red-500 text-xs font-bold" aria-label="Backend Unreachable">
              🔴 Offline
            </span>
          ) : (
            <span className="flex items-center gap-1 text-green-600 text-xs font-bold" aria-label="Backend Online">
              🟢 {healthStatus.data?.status || 'Online'}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
