import React from 'react';

export default function TripScorePanel({ scores }) {
  if (!scores) return null;

  const scoreItems = [
    { label: 'Preference Match', value: scores.preferenceMatch, color: 'from-teal-400 to-teal-600', icon: '🎯' },
    { label: 'Budget Fit', value: scores.budgetFit, color: 'from-green-400 to-green-600', icon: '💰' },
    { label: 'Travel Efficiency', value: scores.travelEfficiency, color: 'from-sky-400 to-sky-600', icon: '⚡' },
    { label: 'Constraint Sat.', value: scores.constraintSatisfaction, color: 'from-amber-400 to-amber-600', icon: '✅' },
    { label: 'Weather Safety', value: scores.weatherSafety, color: 'from-orange-400 to-orange-600', icon: '🌤️' },
    { label: 'Service Readiness', value: scores.serviceReadiness, color: 'from-indigo-400 to-indigo-600', icon: '🤖' },
  ];

  return (
    <section className="bg-white p-8 rounded-[3rem] premium-shadow border border-gray-100/50" aria-labelledby="health-scores-title">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 id="health-scores-title" className="text-2xl font-black text-gray-800 tracking-tight">Trip Health Intelligence</h3>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Real-time feasibility metrics</p>
        </div>
        <div className="bg-travel-teal/5 text-travel-teal px-4 py-2 rounded-2xl font-black text-xs">
          STABLE
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {scoreItems.map((item, idx) => (
          <div key={idx} className="space-y-3 group cursor-default">
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2">
                <span className="text-lg grayscale group-hover:grayscale-0 transition-all duration-300">{item.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.label}</span>
              </div>
              <span className="text-sm font-black text-gray-900">{item.value}%</span>
            </div>
            <div className="w-full bg-gray-50 rounded-full h-3 overflow-hidden border border-gray-100 shadow-inner" role="progressbar" aria-valuenow={item.value} aria-valuemin="0" aria-valuemax="100">
              <div 
                className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000 ease-out`} 
                style={{ width: `${item.value}%`, boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
