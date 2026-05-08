import React from 'react';

export default function Header({ healthStatus }) {
  return (
    <header className="glass sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="text-3xl font-black tracking-tighter text-travel-teal flex items-center gap-2 group cursor-pointer">
            <span className="bg-travel-teal text-white p-1 rounded-lg transform transition-transform group-hover:rotate-12 group-hover:scale-110">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.065M15 3.935V5.5A2.5 2.5 0 0012.5 8h-.5a2 2 0 01-2-2 2 2 0 10-4 0 2 2 0 01-2 2H2.935M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </span>
            TripOS
          </h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="h-px w-8 bg-travel-coral/40"></span>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-travel-coral">
              Next-Gen Travel Intelligence
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1 bg-white/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-travel-sky/30 shadow-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${healthStatus.loading ? 'bg-amber-400 animate-pulse' : healthStatus.error ? 'bg-red-500' : 'bg-green-500'}`}></div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                {healthStatus.loading ? 'Syncing...' : healthStatus.error ? 'Engine Offline' : 'Engine Ready'}
              </span>
            </div>
          </div>
          <button className="bg-travel-teal/10 hover:bg-travel-teal/20 text-travel-teal p-2 rounded-full transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
