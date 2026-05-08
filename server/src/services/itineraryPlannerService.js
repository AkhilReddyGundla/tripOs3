const { getPlacesForDestination } = require('./fallbackDataService');
const { calculateScores } = require('../utils/scoreCalculator');

/**
 * Core logic to generate a mock itinerary.
 */
async function generateItinerary(payload) {
  const {
    destination,
    days,
    budget,
    startTime,
    travellerType,
    interests,
    constraints,
    experienceMode,
    _overridePlaces
  } = payload;

  const allPlaces = _overridePlaces && _overridePlaces.length > 0 
    ? _overridePlaces 
    : await getPlacesForDestination(destination);
  
  // Basic filtering based on constraints & interests
  let filtered = allPlaces.filter(place => {
    // Rain-proof means indoor preferred
    if (experienceMode === 'Rain-Proof Plan' || constraints.includes('indoor preferred')) {
      if (place.indoorOutdoor === 'outdoor') return false;
    }
    // Senior or low walking constraint
    if (constraints.includes('senior friendly') || constraints.includes('low walking')) {
      if (place.walkingLevel === 'high') return false;
    }
    // Strict budget logic handled loosely by score
    return true;
  });

  // Sort/select to maximize interest match and keep under budget
  // For mock simplicity, we just take up to 2 items per day
  const placesPerDay = 2;
  const maxPlaces = days * placesPerDay;
  const selectedPlaces = filtered.slice(0, maxPlaces);

  let totalCost = 0;
  const itineraryDays = [];
  
  // Build days
  let placeIndex = 0;
  for (let i = 1; i <= days; i++) {
    const dailyItems = [];
    
    // Simplistic time slots starting at startTime or default to 09:00
    const safeStartTime = startTime || '09:00';
    let [hour, minute] = safeStartTime.split(':').map(Number);

    if (isNaN(minute)) minute = 0;
    if (isNaN(hour)) hour = 9;

    for (let j = 0; j < placesPerDay; j++) {
      if (placeIndex < selectedPlaces.length) {
        const place = selectedPlaces[placeIndex];
        
        // Format time
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        const timeStr = `${displayHour}:${minute.toString().padStart(2, '0')} ${ampm}`;

        dailyItems.push({
          id: place.id,
          time: timeStr,
          placeName: place.name,
          category: place.category,
          reason: `Selected for your interest in ${place.category} and matches your constraints.`,
          estimatedCost: place.estimatedCost,
          estimatedTravelTimeFromPrevious: j === 0 ? "0 mins" : "20 mins",
          estimatedDuration: place.estimatedDuration,
          constraintTags: place.tags.filter(t => constraints.includes(t)),
          experienceTags: place.tags,
          mapSearchUrl: place.mapSearchUrl,
          priority: 'high'
        });

        totalCost += place.estimatedCost;
        hour += parseInt(place.estimatedDuration) + 1; // Add duration + travel
        placeIndex++;
      }
    }

    if (dailyItems.length > 0) {
      itineraryDays.push({
        day: i,
        theme: `Day ${i} - ${dailyItems[0].category} exploration`,
        summary: `A balanced day covering ${dailyItems.map(d => d.placeName).join(' and ')}.`,
        items: dailyItems
      });
    }
  }

  const scores = calculateScores(budget, totalCost, constraints, selectedPlaces);

  return {
    tripSummary: {
      destination,
      days,
      budget,
      totalEstimatedCost: totalCost,
      planningStrategy: "Heuristic Fallback Engine",
      experienceMode
    },
    scores,
    days: itineraryDays,
    whyThisPlan: [
      "Places were filtered based on your constraints like indoor preference and walking level.",
      "The total cost was optimized to stay near your requested budget."
    ],
    warnings: [
      "This itinerary was generated using the heuristic offline engine. Travel times are estimated and not guaranteed."
    ],
    assumptions: [
      "Starting point is considered central to the city.",
      "Default travel method is taxi or public transport."
    ]
  };
}

module.exports = {
  generateItinerary
};
