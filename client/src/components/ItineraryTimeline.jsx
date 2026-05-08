import React from 'react';
import TripScorePanel from './TripScorePanel';
import DayPlanCard from './DayPlanCard';
import ReplanControls from './ReplanControls';
import ChangeExplanationPanel from './ChangeExplanationPanel';

export default function ItineraryTimeline({ itinerary, onReset, onReplan, isReplanning, replanDiff }) {
  if (!itinerary) return null;

  const { tripSummary, scores, days, whyThisPlan, warnings, assumptions, _meta } = itinerary;
  const isGemini = _meta?.isGeminiGenerated;
  const isGooglePlaces = _meta?.isGooglePlacesUsed;

  return (
    <div className="animate-fade-in space-y-12 pb-24">
      {/* Hero Section */}
      <div className="bg-white p-10 rounded-[3rem] premium-shadow border border-gray-100/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-travel-teal/5 rounded-full blur-3xl"></div>
        
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {isGooglePlaces && (
                <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-green-200">
                  📍 Verified Places
                </span>
              )}
              {isGemini && (
                <span className="bg-purple-100 text-purple-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-purple-200 animate-pulse">
                  ✨ Gemini AI Engine
                </span>
              )}
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
              Adventure in <span className="text-travel-teal">{tripSummary?.destination}</span>
            </h2>
            
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Duration</span>
                <span className="text-lg font-bold text-gray-800">{tripSummary?.days} Days</span>
              </div>
              <div className="h-8 w-px bg-gray-100"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Est. Cost</span>
                <span className="text-lg font-bold text-travel-teal">₹{tripSummary?.totalEstimatedCost}</span>
              </div>
              <div className="h-8 w-px bg-gray-100"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Experience Mode</span>
                <span className="text-lg font-bold text-travel-coral capitalize">{tripSummary?.experienceMode}</span>
              </div>
            </div>
          </div>

          <button 
            onClick={onReset}
            className="group flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all active:scale-95 self-start md:self-center"
          >
            <span>New Search</span>
            <svg className="w-5 h-5 group-hover:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
          </button>
        </div>
      </div>

      <TripScorePanel scores={scores} />

      <ReplanControls onReplan={onReplan} isReplanning={isReplanning} />

      {replanDiff && <ChangeExplanationPanel diff={replanDiff} />}

      {warnings && warnings.length > 0 && (
        <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">⚠️</div>
          <div>
            <h3 className="font-bold text-amber-900 mb-2">Engine Constraints & Warnings</h3>
            <ul className="space-y-1">
              {warnings.map((w, idx) => (
                <li key={idx} className="text-sm text-amber-800 font-medium">• {w}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="space-y-12">
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">Timeline Journey</h3>
          <div className="h-px flex-1 bg-gray-100"></div>
        </div>
        
        <div className="space-y-16">
          {days?.map((dayPlan) => (
            <DayPlanCard key={dayPlan.day} dayPlan={dayPlan} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12">
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 premium-shadow">
          <h4 className="text-lg font-black text-travel-teal mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-travel-teal/10 rounded-xl flex items-center justify-center text-sm">💡</span>
            Why this plan?
          </h4>
          <ul className="space-y-4">
            {whyThisPlan?.map((reason, idx) => (
              <li key={idx} className="text-sm text-gray-600 font-medium leading-relaxed bg-gray-50 p-4 rounded-2xl">{reason}</li>
            ))}
          </ul>
        </div>
        
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 premium-shadow">
          <h4 className="text-lg font-black text-gray-700 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center text-sm">📋</span>
            Engine Assumptions
          </h4>
          <ul className="space-y-4">
            {assumptions?.map((assumption, idx) => (
              <li key={idx} className="text-sm text-gray-500 font-medium leading-relaxed border-b border-gray-50 pb-4 last:border-0">{assumption}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
