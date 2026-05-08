import React from 'react';

const TRAVELLER_TYPES = [
  { id: 'solo', label: 'Solo', icon: '👤' },
  { id: 'couple', label: 'Couple', icon: '👩‍❤️‍👨' },
  { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
  { id: 'senior', label: 'Senior', icon: '👴' },
  { id: 'kids', label: 'With Kids', icon: '🧒' },
  { id: 'friends', label: 'Friends', icon: '👯‍♂️' },
];

const INTERESTS = [
  'food', 'history', 'nature', 'shopping', 'nightlife', 'tech', 'culture', 'photography', 'hidden gems'
];

const CONSTRAINTS = [
  'vegetarian', 'low walking', 'indoor preferred', 'avoid crowded places', 
  'strict budget', 'accessibility needed', 'family friendly', 'senior friendly', 
  'rain safe', 'public transport preferred'
];

export default function TripInputForm({ formData, setFormData, onSubmit, isSubmitting }) {
  
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
  };

  const handleArrayToggle = (field, item) => {
    setFormData(prev => {
      const current = prev[field] || [];
      const updated = current.includes(item)
        ? current.filter(i => i !== item)
        : [...current, item];
      return { ...prev, [field]: updated };
    });
  };

  return (
    <form onSubmit={onSubmit} className="bg-white p-8 sm:p-10 rounded-[2.5rem] premium-shadow border border-gray-100/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-travel-teal/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-travel-coral/5 rounded-full blur-3xl"></div>
      
      <div className="relative">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <span className="w-10 h-10 bg-travel-sky/30 rounded-xl flex items-center justify-center text-xl">🗺️</span>
          Your Trip DNA
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 mb-10">
          {/* Destination */}
          <div className="space-y-2">
            <label htmlFor="destination" className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">
              Destination
            </label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-travel-teal transition-colors">📍</span>
              <input
                type="text"
                id="destination"
                name="destination"
                required
                value={formData.destination || ''}
                onChange={handleChange}
                placeholder="Where to next?"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-travel-teal focus:bg-white transition-all text-gray-800 font-medium placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Number of days */}
          <div className="space-y-2">
            <label htmlFor="days" className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">
              Duration
            </label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-travel-teal transition-colors">🗓️</span>
              <input
                type="number"
                id="days"
                name="days"
                min="1"
                max="90"
                required
                value={formData.days || ''}
                onChange={handleChange}
                placeholder="Days"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-travel-teal focus:bg-white transition-all text-gray-800 font-medium placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label htmlFor="budget" className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">
              Estimated Budget (INR)
            </label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-travel-teal transition-colors">₹</span>
              <input
                type="number"
                id="budget"
                name="budget"
                min="10"
                required
                value={formData.budget || ''}
                onChange={handleChange}
                placeholder="How much for the trip?"
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-travel-teal focus:bg-white transition-all text-gray-800 font-medium placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Traveller Type */}
          <div className="space-y-2">
            <label htmlFor="travellerType" className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">
              Travel Buddy
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TRAVELLER_TYPES.map(type => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, travellerType: type.id }))}
                  className={`flex flex-col items-center justify-center py-3 rounded-2xl border transition-all
                    ${formData.travellerType === type.id 
                      ? 'bg-travel-teal/10 border-travel-teal text-travel-teal scale-105 z-10' 
                      : 'bg-gray-50 border-transparent text-gray-500 hover:bg-gray-100'}`}
                >
                  <span className="text-xl mb-1">{type.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-tighter">{type.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 mb-10">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4 ml-1">Interests</label>
            <div className="flex flex-wrap gap-3">
              {INTERESTS.map(interest => {
                const isSelected = (formData.interests || []).includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleArrayToggle('interests', interest)}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold capitalize transition-all
                      ${isSelected 
                        ? 'bg-travel-teal text-white shadow-lg shadow-travel-teal/20' 
                        : 'bg-white border border-gray-100 text-gray-500 hover:border-travel-teal/30 hover:text-travel-teal'}`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-4 ml-1">Constraints & Preferences</label>
            <div className="flex flex-wrap gap-3">
              {CONSTRAINTS.map(constraint => {
                const isSelected = (formData.constraints || []).includes(constraint);
                return (
                  <button
                    key={constraint}
                    type="button"
                    onClick={() => handleArrayToggle('constraints', constraint)}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold capitalize transition-all
                      ${isSelected 
                        ? 'bg-travel-coral text-white shadow-lg shadow-travel-coral/20' 
                        : 'bg-white border border-gray-100 text-gray-400 hover:border-travel-coral/30 hover:text-travel-coral'}`}
                  >
                    {constraint}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <p className="text-[10px] text-gray-400 max-w-xs text-center sm:text-left">
            By clicking generate, TripOS will use real-world data and Gemini AI to build your unique plan.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto sm:ml-auto btn-primary flex items-center justify-center gap-3 min-w-[200px]"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                Analyzing Data...
              </>
            ) : (
              <>
                <span>Generate Itinerary</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
