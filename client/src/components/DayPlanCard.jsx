import React from 'react';
import PlaceCard from './PlaceCard';

export default function DayPlanCard({ dayPlan }) {
  return (
    <div className="relative">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-48 flex-shrink-0">
          <div className="sticky top-32 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 bg-travel-teal text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-travel-teal/20">
                {dayPlan.day}
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-travel-teal">Day</span>
            </div>
            <h4 className="text-xl font-black text-gray-900 leading-tight">
              {dayPlan.theme}
            </h4>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">
              {dayPlan.summary}
            </p>
          </div>
        </div>
        
        <div className="flex-1 space-y-6 relative">
          {/* Vertical line connector */}
          <div className="absolute left-6 top-10 bottom-10 w-px bg-gray-100 hidden md:block"></div>
          
          {dayPlan.items?.map((item, idx) => (
            <PlaceCard key={idx} place={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
