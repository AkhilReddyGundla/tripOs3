import { useState, useEffect } from 'react';
import Header from './components/Header';
import ExperienceModeCards from './components/ExperienceModeCards';
import TripInputForm from './components/TripInputForm';
import ErrorState from './components/ErrorState';
import LoadingSkeleton from './components/LoadingSkeleton';
import ItineraryTimeline from './components/ItineraryTimeline';
import { planTrip, replanTrip } from './api/tripApi';

function App() {
  const [healthStatus, setHealthStatus] = useState({ loading: true, data: null, error: null });
  
  // Phase 2 State
  const [selectedMode, setSelectedMode] = useState('budget');
  const [formData, setFormData] = useState({
    destination: '',
    days: 3,
    budget: 5000,
    startTime: '',
    travellerType: 'solo',
    interests: [],
    constraints: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isReplanning, setIsReplanning] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [itinerary, setItinerary] = useState(null);
  const [replanDiff, setReplanDiff] = useState(null);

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

  const handleSubmit = async (e) => {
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

    try {
      const payload = { ...formData, experienceMode: selectedMode };
      const response = await planTrip(payload);
      setItinerary(response);
      setShowPreview(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setValidationError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setShowPreview(false);
    setItinerary(null);
    setReplanDiff(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplan = async (eventType) => {
    setIsReplanning(true);
    setValidationError('');
    try {
      const payload = {
        existingItinerary: itinerary,
        eventType,
        completedPlaces: [], // For demo purposes
        currentTime: '10:00'
      };
      const response = await replanTrip(payload);
      
      setItinerary(response.updatedItinerary);
      setReplanDiff(response);
    } catch (err) {
      setValidationError(err.message);
    } finally {
      setIsReplanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-travel-cream selection:bg-travel-teal selection:text-white">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-travel-teal/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-travel-coral/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 left-1/4 w-64 h-64 bg-travel-sky/10 rounded-full blur-3xl"></div>
      </div>

      <Header healthStatus={healthStatus} />

      <main className="relative max-w-6xl mx-auto px-6 py-12">
        {isSubmitting ? (
          <div className="animate-fade-in">
            <LoadingSkeleton />
          </div>
        ) : !showPreview ? (
          <div className="animate-fade-in">
            <div className="mb-12 text-center">
              <span className="inline-block px-4 py-1.5 bg-travel-teal/10 text-travel-teal text-[10px] font-black uppercase tracking-[0.25em] rounded-full mb-4">
                Explore the Unexplored
              </span>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter mb-4">
                Where to <span className="text-travel-teal">Discover</span> Next?
              </h2>
              <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
                TripOS combines real-world discovery with Gemini AI to craft the perfect itinerary tailored to your vibe.
              </p>
            </div>

            <ErrorState message={validationError} />

            <div className="space-y-16">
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
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <ItineraryTimeline 
              itinerary={itinerary} 
              onReset={handleReset} 
              onReplan={handleReplan}
              isReplanning={isReplanning}
              replanDiff={replanDiff}
            />
          </div>
        )}
      </main>

      <footer className="py-12 border-t border-gray-100/50 text-center relative space-y-2">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em]">
          Powered by Gemini AI & Google Maps Platform
        </p>
        <p className="text-[10px] text-travel-teal font-black uppercase tracking-[0.2em]">
          Deployment Credit ID: 0UYPDGT4TC751JXJ
        </p>
      </footer>
    </div>
  );
}

export default App;
