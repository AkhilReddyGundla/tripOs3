import React from 'react';

const MODES = [
  { id: 'budget', title: 'Budget Explorer', icon: '💰', desc: 'Optimize for savings', color: 'teal' },
  { id: 'family', title: 'Family Safe Trip', icon: '👨‍👩‍👧‍👦', desc: 'Safe & fun for all', color: 'orange' },
  { id: 'rain', title: 'Rain-Proof Plan', icon: '☔', desc: 'Stay dry & happy', color: 'blue' },
  { id: 'foodie', title: 'Foodie Trail', icon: '🍜', desc: 'Best local flavors', color: 'red' },
  { id: 'senior', title: 'Senior Friendly', icon: '🧓', desc: 'Comfort & accessibility', color: 'cyan' },
  { id: 'couple', title: 'Couple Experience', icon: '💑', desc: 'Romantic & unique', color: 'pink' },
  { id: 'workation', title: 'Workation Mode', icon: '💻', desc: 'Work-life balance', color: 'indigo' },
  { id: 'hidden', title: 'Hidden Gems', icon: '💎', desc: 'Off the beaten path', color: 'purple' }
];

export default function ExperienceModeCards({ selectedMode, onSelectMode }) {
  return (
    <section className="my-12 animate-fade-in" aria-labelledby="experience-modes-title">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 id="experience-modes-title" className="text-2xl font-bold text-gray-800">
            Choose Your Vibe
          </h2>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Select an engine personality</p>
        </div>
      </div>
      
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
                relative group flex flex-col items-start p-5 rounded-[2rem] border transition-all duration-300
                ${isSelected 
                  ? 'bg-white premium-shadow border-travel-teal ring-1 ring-travel-teal/20 scale-105 z-10' 
                  : 'bg-white/50 border-gray-100 hover:border-gray-200 hover:bg-white'}
              `}
            >
              <div className={`
                w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform group-hover:scale-110
                ${isSelected ? 'bg-travel-teal text-white' : 'bg-gray-100 text-gray-400'}
              `}>
                {mode.icon}
              </div>
              <span className={`font-bold text-sm ${isSelected ? 'text-travel-teal' : 'text-gray-700'}`}>{mode.title}</span>
              <p className="text-[10px] text-gray-400 mt-1 text-left font-medium">{mode.desc}</p>
              
              {isSelected && (
                <div className="absolute top-4 right-4 text-travel-teal">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
