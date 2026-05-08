import React from 'react';

export default function ChangeExplanationPanel({ diff }) {
  if (!diff) return null;

  const { changeSummary, removedPlaces, addedPlaces, preservedPlaces } = diff;

  if (!changeSummary || changeSummary.length === 0) return null;

  return (
    <div className="bg-travel-sky/5 p-6 rounded-2xl border border-travel-sky/20 mb-8">
      <h3 className="text-xl font-bold text-travel-teal mb-4 flex items-center gap-2">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
        Replanning Changes
      </h3>

      <div className="space-y-4 mb-6">
        {changeSummary.map((sum, idx) => (
          <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
            <p className="font-semibold text-gray-800">{sum.change}</p>
            <p className="text-sm text-gray-600 mt-1">{sum.reason}</p>
            <p className="text-xs text-travel-coral mt-2 font-medium bg-travel-coral/10 inline-block px-2 py-1 rounded">{sum.impact}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addedPlaces && addedPlaces.length > 0 && (
          <div className="bg-green-50 p-4 rounded-xl border border-green-100">
            <h4 className="font-bold text-green-800 mb-2 flex items-center gap-1">
              <span className="text-lg">+</span> Added Places
            </h4>
            <ul className="space-y-2">
              {addedPlaces.map((place, idx) => (
                <li key={idx} className="text-sm">
                  <span className="font-semibold text-gray-800">{place.placeName}</span>
                  <p className="text-gray-600 text-xs mt-0.5">{place.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {removedPlaces && removedPlaces.length > 0 && (
          <div className="bg-red-50 p-4 rounded-xl border border-red-100">
            <h4 className="font-bold text-red-800 mb-2 flex items-center gap-1">
              <span className="text-lg">-</span> Removed Places
            </h4>
            <ul className="space-y-2">
              {removedPlaces.map((place, idx) => (
                <li key={idx} className="text-sm line-through decoration-red-400">
                  <span className="font-semibold text-gray-800">{place.placeName}</span>
                  <p className="text-gray-600 text-xs mt-0.5 no-underline">{place.reason}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
