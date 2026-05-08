const { calculateScores } = require('../utils/scoreCalculator');

/**
 * Fallback replanning logic using simple heuristics when AI is unavailable.
 */
function fallbackReplanItinerary(existingItinerary, eventType, candidatePlaces) {
  // Deep clone to avoid mutating the original
  const updatedItinerary = JSON.parse(JSON.stringify(existingItinerary));
  
  const removedPlaces = [];
  const addedPlaces = [];
  const preservedPlaces = [];
  const changeSummary = [];

  let isModified = false;

  updatedItinerary.days.forEach(day => {
    const newItems = [];
    day.items.forEach(item => {
      let shouldRemove = false;
      let replacement = null;

      if (eventType === 'RAIN_MODE') {
        // Remove outdoor places and replace with indoor
        if (item.experienceTags && item.experienceTags.includes('outdoor')) {
          shouldRemove = true;
          replacement = candidatePlaces.find(p => p.indoorOutdoor === 'indoor' && !updatedItinerary.days.some(d => d.items.some(i => i.id === p.id)));
        }
      } else if (eventType === 'LOW_ENERGY' || eventType === 'SENIOR_FRIENDLY') {
        // Remove high walking places
        if (item.constraintTags && item.constraintTags.includes('high walking')) { // Assuming we map this loosely
          shouldRemove = true;
          replacement = candidatePlaces.find(p => p.walkingLevel === 'low' && !updatedItinerary.days.some(d => d.items.some(i => i.id === p.id)));
        }
      } else if (eventType === 'BUDGET_CUT') {
        // Remove expensive places (>1000)
        if (item.estimatedCost > 1000) {
          shouldRemove = true;
          replacement = candidatePlaces.find(p => p.estimatedCost === 0 && !updatedItinerary.days.some(d => d.items.some(i => i.id === p.id)));
        }
      } else if (eventType === 'LATE_START') {
        // For fallback demo, just drop the first item of the first day
        if (day.day === 1 && newItems.length === 0) {
          shouldRemove = true;
        }
      }

      if (shouldRemove) {
        isModified = true;
        removedPlaces.push({ placeName: item.placeName, reason: `Removed due to ${eventType} constraints.` });
        
        if (replacement) {
          const newItem = {
            id: replacement.id,
            time: item.time, // reuse slot
            placeName: replacement.name,
            category: replacement.category,
            reason: `Added as a suitable replacement for ${eventType}.`,
            estimatedCost: replacement.estimatedCost || 0,
            estimatedTravelTimeFromPrevious: item.estimatedTravelTimeFromPrevious,
            estimatedDuration: replacement.estimatedDuration || '2 hours',
            constraintTags: replacement.tags || [],
            experienceTags: replacement.tags || [],
            mapSearchUrl: replacement.mapSearchUrl,
            priority: 'medium'
          };
          newItems.push(newItem);
          addedPlaces.push({ placeName: newItem.placeName, reason: newItem.reason });
        }
      } else {
        newItems.push(item);
        preservedPlaces.push({ placeName: item.placeName, reason: 'Matched current constraints.' });
      }
    });
    day.items = newItems;
  });

  if (isModified) {
    changeSummary.push({
      change: `Applied ${eventType} fallback rules.`,
      reason: "User requested a change.",
      impact: `Modified ${removedPlaces.length} places.`
    });
  } else {
    changeSummary.push({
      change: "No changes needed.",
      reason: `Existing plan already fits ${eventType} or no suitable replacements found.`,
      impact: "Zero places modified."
    });
  }

  // Recalculate basic cost
  let newTotalCost = 0;
  updatedItinerary.days.forEach(day => {
    day.items.forEach(item => {
      newTotalCost += item.estimatedCost;
    });
  });
  updatedItinerary.tripSummary.totalEstimatedCost = newTotalCost;
  
  // We don't recalculate scores perfectly in fallback, just return previous or tweaked slightly
  const newScores = updatedItinerary.scores;
  if (eventType === 'RAIN_MODE') newScores.weatherSafety = 100;
  if (eventType === 'BUDGET_CUT') newScores.budgetFit = 100;

  return {
    updatedItinerary,
    changeSummary,
    removedPlaces,
    addedPlaces,
    preservedPlaces,
    suggestedAgentActions: [],
    newScores
  };
}

module.exports = {
  fallbackReplanItinerary
};
