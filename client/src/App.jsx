import { useState, useEffect } from 'react';
import Header from './components/Header';
import ExperienceModeCards from './components/ExperienceModeCards';
import TripInputForm from './components/TripInputForm';
import ErrorState from './components/ErrorState';

function App() {
  const [healthStatus, setHealthStatus] = useState({ loading: true, data: null, error: null });
  
  // Phase 2 State
  const [selectedMode, setSelectedMode] = useState('');
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    budget: '',
    startTime: '',
    travellerType: 'solo',
    interests: [],
    constraints: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await fetch('/api/health');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setHealthStatus({ loading: false, data, error: null });
      } catch (err) {
        setHealthStatus({ loading: false, data: null, error: err.message });
      }
    };

    fetchHealth();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');
    
    // Basic validation
    if (!formData.destination.trim()) {
      setValidationError('Destination is required.');
      return;
    }
    if (!selectedMode) {
      setValidationError('Please select an Experience Mode before continuing.');
      return;
    }

    setIsSubmitting(true);

    // Simulate basic processing delay before showing preview
    setTimeout(() => {
      setIsSubmitting(false);
      setShowPreview(true);
    }, 800);
  };

  const handleReset = () => {
    setShowPreview(false);
  };

  return (
    <div className="min-h-screen bg-travel-cream font-sans text-gray-800">
      <Header healthStatus={healthStatus} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!showPreview ? (
          <>
            <div className="mb-8 text-center md:text-left">
              <h2 className="text-4xl font-extrabold text-travel-teal mb-3">Plan Your Next Adventure</h2>
              <p className="text-lg text-gray-600">Tell us what you love, and we'll craft the perfect itinerary.</p>
            </div>

            <ErrorState message={validationError} />

            <ExperienceModeCards 
              selectedMode={selectedMode} 
              onSelectMode={setSelectedMode} 
            />

            <TripInputForm 
              formData={formData} 
              setFormData={setFormData} 
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </>
        ) : (
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-travel-sky/30">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-3xl font-bold text-travel-teal">Trip Preferences Captured</h2>
                <p className="text-gray-500 mt-1">This is a JSON preview of your local state.</p>
              </div>
              <button 
                onClick={handleReset}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Edit Details
              </button>
            </div>

            <div className="bg-gray-900 rounded-xl p-6 overflow-x-auto">
              <pre className="text-green-400 text-sm font-mono">
{JSON.stringify({ selectedMode, ...formData }, null, 2)}
              </pre>
            </div>
            
            <div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 font-medium">
                <span role="img" aria-label="info">ℹ️</span> Backend planning API integration is scheduled for Phase 3!
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
