import React from 'react';

const TRAVELLER_TYPES = [
  { id: 'solo', label: 'Solo' },
  { id: 'couple', label: 'Couple' },
  { id: 'family', label: 'Family' },
  { id: 'senior', label: 'Senior' },
  { id: 'kids', label: 'With Kids' },
  { id: 'friends', label: 'Friends' },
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
    <form onSubmit={onSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Trip Details</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Destination */}
        <div>
          <label htmlFor="destination" className="block text-sm font-semibold text-gray-700 mb-1">
            Destination <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="destination"
            name="destination"
            required
            value={formData.destination || ''}
            onChange={handleChange}
            placeholder="e.g. Tokyo, Japan"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-travel-teal transition-colors"
          />
        </div>

        {/* Start Time */}
        <div>
          <label htmlFor="startTime" className="block text-sm font-semibold text-gray-700 mb-1">
            Start Time <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="datetime-local"
            id="startTime"
            name="startTime"
            required
            value={formData.startTime || ''}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-travel-teal transition-colors"
          />
        </div>

        {/* Number of days */}
        <div>
          <label htmlFor="days" className="block text-sm font-semibold text-gray-700 mb-1">
            Number of Days <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="number"
            id="days"
            name="days"
            min="1"
            max="90"
            required
            value={formData.days || ''}
            onChange={handleChange}
            placeholder="e.g. 5"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-travel-teal transition-colors"
          />
        </div>

        {/* Budget */}
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-1">
            Budget (USD) <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="number"
            id="budget"
            name="budget"
            min="10"
            required
            value={formData.budget || ''}
            onChange={handleChange}
            placeholder="e.g. 1500"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-travel-teal transition-colors"
          />
        </div>

        {/* Traveller Type */}
        <div className="md:col-span-2">
          <label htmlFor="travellerType" className="block text-sm font-semibold text-gray-700 mb-1">
            Traveller Type
          </label>
          <select
            id="travellerType"
            name="travellerType"
            value={formData.travellerType || 'solo'}
            onChange={handleChange}
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-travel-teal focus:border-travel-teal transition-colors"
          >
            {TRAVELLER_TYPES.map(type => (
              <option key={type.id} value={type.id}>{type.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-8">
        <fieldset>
          <legend className="text-sm font-semibold text-gray-700 mb-3">Interests</legend>
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map(interest => {
              const isSelected = (formData.interests || []).includes(interest);
              return (
                <label 
                  key={interest} 
                  className={`
                    cursor-pointer inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border transition-colors
                    focus-within:ring-2 focus-within:ring-travel-teal focus-within:ring-offset-1
                    ${isSelected ? 'bg-travel-sky/20 border-travel-sky text-travel-teal' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}
                  `}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isSelected}
                    onChange={() => handleArrayToggle('interests', interest)}
                  />
                  <span className="capitalize">{interest}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="mb-8">
        <fieldset>
          <legend className="text-sm font-semibold text-gray-700 mb-3">Constraints & Preferences</legend>
          <div className="flex flex-wrap gap-2">
            {CONSTRAINTS.map(constraint => {
              const isSelected = (formData.constraints || []).includes(constraint);
              return (
                <label 
                  key={constraint} 
                  className={`
                    cursor-pointer inline-flex items-center px-4 py-2 rounded-full text-sm font-medium border transition-colors
                    focus-within:ring-2 focus-within:ring-travel-coral focus-within:ring-offset-1
                    ${isSelected ? 'bg-travel-coral/10 border-travel-coral text-travel-coral' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'}
                  `}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isSelected}
                    onChange={() => handleArrayToggle('constraints', constraint)}
                  />
                  <span className="capitalize">{constraint}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-travel-teal hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-xl shadow-sm transition-colors focus:outline-none focus:ring-4 focus:ring-teal-300 disabled:opacity-50 flex items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" aria-hidden="true"></div>
              Generating Preview...
            </>
          ) : (
            'View Preview'
          )}
        </button>
      </div>
    </form>
  );
}
