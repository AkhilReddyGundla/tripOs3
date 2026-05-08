import React from 'react';

const REPLAN_EVENTS = [
  { id: 'LATE_START', label: 'I woke up late', icon: '⏰' },
  { id: 'RAIN_MODE', label: 'It started raining', icon: '🌧️' },
  { id: 'LOW_ENERGY', label: 'I am tired', icon: '🔋' },
  { id: 'BUDGET_CUT', label: 'Reduce my budget', icon: '💸' },
  { id: 'FIND_FOOD', label: 'Find food near me', icon: '🍔' },
  { id: 'NEED_RIDE', label: 'Need a ride', icon: '🚕' },
  { id: 'AVOID_CROWDS', label: 'Avoid crowded places', icon: '🤫' },
  { id: 'SENIOR_FRIENDLY', label: 'Make it senior friendly', icon: '🧓' },
  { id: 'KID_FRIENDLY', label: 'Make it kid friendly', icon: '🧸' },
];

export default function ReplanControls({ onReplan, isReplanning }) {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-travel-sky/30 mb-8 overflow-hidden">
      <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
        <span className="text-xl">⚡</span> Quick Replanning
      </h3>
      <p className="text-sm text-gray-600 mb-4">Plans changed? Click an event below to dynamically adjust your itinerary.</p>
      
      <div className="flex overflow-x-auto pb-2 gap-3 snap-x hide-scrollbar">
        {REPLAN_EVENTS.map(event => (
          <button
            key={event.id}
            onClick={() => onReplan(event.id)}
            disabled={isReplanning}
            className={`snap-start flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 shadow-sm transition-all
              ${isReplanning 
                ? 'opacity-50 cursor-not-allowed bg-gray-50 text-gray-400' 
                : 'bg-white hover:bg-travel-sky/10 hover:border-travel-teal text-gray-700 hover:text-travel-teal font-medium active:scale-95'
              }`}
          >
            <span>{event.icon}</span>
            <span className="whitespace-nowrap">{event.label}</span>
          </button>
        ))}
      </div>

      {isReplanning && (
        <div className="mt-4 flex items-center gap-3 text-travel-teal font-medium animate-pulse">
          <div className="w-5 h-5 border-2 border-travel-teal border-t-transparent rounded-full animate-spin"></div>
          Replanning your trip...
        </div>
      )}
    </div>
  );
}
