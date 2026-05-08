import React from 'react';

export default function PlaceCard({ place }) {
  return (
    <div className="relative group">
      {/* Time Indicator for Desktop */}
      <div className="absolute left-0 top-6 -translate-x-full pr-8 hidden md:block w-32 text-right">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">{place.time}</span>
      </div>

      {/* Timeline Dot */}
      <div className="absolute left-6 top-7 w-3 h-3 rounded-full bg-white border-2 border-travel-teal shadow-md z-10 group-hover:scale-125 transition-transform"></div>
      
      <div className="ml-12 bg-white p-6 rounded-3xl border border-gray-100/80 premium-shadow group-hover:border-travel-teal/30 transition-all">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 md:hidden mb-2">
              <span className="bg-travel-teal/10 text-travel-teal text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                {place.time}
              </span>
            </div>
            <h4 className="text-xl font-black text-gray-800 tracking-tight">{place.placeName}</h4>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-travel-teal bg-travel-teal/5 px-2 py-0.5 rounded italic">
                {place.category}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {place.estimatedDuration}
              </span>
            </div>
          </div>
          
          <div className="flex flex-col sm:items-end">
            <span className="text-lg font-black text-gray-900">₹{place.estimatedCost}</span>
            <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Est. Cost</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 leading-relaxed font-medium mb-6">
          {place.reason}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {place.constraintTags?.map(tag => (
            <span key={tag} className="px-3 py-1 bg-travel-coral/5 text-travel-coral text-[9px] font-black uppercase tracking-widest rounded-full border border-travel-coral/10">
              {tag}
            </span>
          ))}
          {place.experienceTags?.map(tag => (
            <span key={tag} className="px-3 py-1 bg-travel-teal/5 text-travel-teal text-[9px] font-black uppercase tracking-widest rounded-full border border-travel-teal/10">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-5 border-t border-gray-50">
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            <span className="text-[10px] font-bold uppercase tracking-widest">Travel: {place.estimatedTravelTimeFromPrevious}</span>
          </div>
          
          {place.mapSearchUrl && (
            <a 
              href={place.mapSearchUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-2.5 bg-gray-50 hover:bg-travel-teal hover:text-white text-gray-500 text-[10px] font-black uppercase tracking-[0.15em] rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              Google Maps
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
