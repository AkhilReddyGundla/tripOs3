import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="space-y-12 animate-pulse" aria-label="Analyzing your trip requirements...">
      {/* Hero Skeleton */}
      <div className="bg-white/50 p-10 rounded-[3rem] border border-gray-100">
        <div className="space-y-6">
          <div className="flex gap-2">
            <div className="h-6 bg-gray-200 rounded-full w-24"></div>
            <div className="h-6 bg-gray-200 rounded-full w-32"></div>
          </div>
          <div className="h-12 bg-gray-200 rounded-3xl w-3/4"></div>
          <div className="flex gap-8">
            <div className="h-10 bg-gray-200 rounded-xl w-20"></div>
            <div className="h-10 bg-gray-200 rounded-xl w-32"></div>
            <div className="h-10 bg-gray-200 rounded-xl w-24"></div>
          </div>
        </div>
      </div>

      {/* Scores Skeleton */}
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100">
        <div className="h-8 bg-gray-200 rounded-2xl w-48 mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="space-y-3">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="h-4 bg-gray-200 rounded w-8"></div>
              </div>
              <div className="h-3 bg-gray-200 rounded-full w-full"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline Skeleton */}
      <div className="space-y-12">
        <div className="h-10 bg-gray-200 rounded-2xl w-64"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 space-y-4">
            <div className="h-12 bg-gray-200 rounded-2xl w-12"></div>
            <div className="h-6 bg-gray-200 rounded-xl w-32"></div>
            <div className="h-20 bg-gray-200 rounded-2xl w-full"></div>
          </div>
          <div className="col-span-3 space-y-8">
            {[1, 2].map(i => (
              <div key={i} className="h-48 bg-white/50 border border-gray-100 rounded-[2.5rem]"></div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center py-8">
        <p className="text-sm font-bold text-travel-teal uppercase tracking-widest animate-bounce">
          Syncing with Gemini Engine...
        </p>
      </div>
    </div>
  );
}
