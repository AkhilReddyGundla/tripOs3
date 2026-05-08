import React from 'react';

const MODES = [
  { id: 'budget', title: 'Budget Explorer', icon: '💰', color: 'bg-green-100 hover:bg-green-200 border-green-300 text-green-800' },
  { id: 'family', title: 'Family Safe Trip', icon: '👨‍👩‍👧‍👦', color: 'bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-800' },
  { id: 'rain', title: 'Rain-Proof Plan', icon: '☔', color: 'bg-blue-100 hover:bg-blue-200 border-blue-300 text-blue-800' },
  { id: 'foodie', title: 'Foodie Trail', icon: '🍜', color: 'bg-red-100 hover:bg-red-200 border-red-300 text-red-800' },
  { id: 'senior', title: 'Senior Friendly', icon: '🧓', color: 'bg-teal-100 hover:bg-teal-200 border-teal-300 text-teal-800' },
  { id: 'couple', title: 'Couple Experience', icon: '💑', color: 'bg-pink-100 hover:bg-pink-200 border-pink-300 text-pink-800' },
  { id: 'workation', title: 'Workation Mode', icon: '💻', color: 'bg-indigo-100 hover:bg-indigo-200 border-indigo-300 text-indigo-800' },
  { id: 'hidden', title: 'Hidden Gems', icon: '💎', color: 'bg-purple-100 hover:bg-purple-200 border-purple-300 text-purple-800' }
];

export default function ExperienceModeCards({ selectedMode, onSelectMode }) {
  return (
    <section className="my-8" aria-labelledby="experience-modes-title">
      <h2 id="experience-modes-title" className="text-2xl font-bold text-gray-800 mb-4">
        Choose an Experience Mode
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {MODES.map((mode) => {
          const isSelected = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelectMode(mode.id)}
              aria-pressed={isSelected}
              className={`
                relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200
                focus:outline-none focus:ring-4 focus:ring-sky-400 focus:border-sky-400
                ${mode.color}
                ${isSelected ? 'ring-4 ring-offset-2 ring-travel-teal border-transparent shadow-md transform scale-105' : 'shadow-sm opacity-90'}
              `}
            >
              {isSelected && (
                <div className="absolute top-2 right-2 bg-travel-teal text-white rounded-full p-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              <span className="text-3xl mb-2" aria-hidden="true">{mode.icon}</span>
              <span className="font-semibold text-center leading-tight">{mode.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
