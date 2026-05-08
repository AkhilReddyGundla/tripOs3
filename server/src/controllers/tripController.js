const { generateItinerary } = require('../services/itineraryPlannerService');
const { generateItineraryWithGemini, replanItineraryWithGemini } = require('../services/geminiService');
const { getPlacesForDestination } = require('../services/fallbackDataService');
const { getCoordinates } = require('../services/geocodingService');
const { fetchCandidatePlaces } = require('../services/googlePlacesService');
const { fallbackReplanItinerary } = require('../services/replanningService');
const cache = require('../utils/cache');

async function planTrip(req, res, next) {
  try {
    // Basic sanitization
    const sanitize = (str) => typeof str === 'string' ? str.replace(/[<>]/g, '').trim() : str;
    
    const userInput = {
      ...req.body,
      destination: sanitize(req.body.destination),
      travellerType: sanitize(req.body.travellerType)
    };
    let itinerary;
    let isGeminiGenerated = false;

    let candidatePlaces = [];
    let isGooglePlacesUsed = false;

    // 1. Try to get candidate places (via Google Places or Fallback)
    try {
      if (process.env.GOOGLE_MAPS_API_KEY) {
        const cacheKey = `${userInput.destination}_${(userInput.interests || []).join(',')}`;
        const cached = cache.get(cacheKey);

        if (cached) {
          console.log(`[TripOS] Found cached Google places for ${userInput.destination}`);
          candidatePlaces = cached;
          isGooglePlacesUsed = true;
        } else {
          console.log(`[TripOS] Calling Google Geocoding for ${userInput.destination}...`);
          const coords = await getCoordinates(userInput.destination);
          if (coords) {
            console.log(`[TripOS] Calling Google Places for coords ${coords.lat}, ${coords.lng}...`);
            const places = await fetchCandidatePlaces(coords.lat, coords.lng, userInput.interests, userInput.destination);
            if (places.length > 0) {
              candidatePlaces = places;
              isGooglePlacesUsed = true;
              cache.set(cacheKey, places);
              console.log(`[TripOS] Successfully fetched ${places.length} places from Google APIs.`);
            }
          }
        }
      }
    } catch (googleError) {
      console.warn('[TripOS] Google APIs failed, will use fallback data:', googleError.message);
    }

    if (!isGooglePlacesUsed) {
      console.log(`[TripOS] Using fallback candidate places for ${userInput.destination}...`);
      candidatePlaces = await getPlacesForDestination(userInput.destination);
      if (candidatePlaces.length === 0) {
        console.warn(`[TripOS] No local fallback data for '${userInput.destination}'. Proceeding with Gemini internal knowledge.`);
      }
    }

    // 2. Try Gemini with candidate places
    if (process.env.GEMINI_API_KEY) {
      try {
        console.log(`[TripOS] Attempting Gemini AI generation...`);
        itinerary = await generateItineraryWithGemini(userInput, candidatePlaces);
        isGeminiGenerated = true;
        console.log(`[TripOS] Gemini AI generation successful!`);
        
        // Add map URLs back since we trimmed them to save tokens
        itinerary.days?.forEach(day => {
          day.items?.forEach(item => {
            const originalPlace = candidatePlaces.find(p => p.id === item.id);
            if (originalPlace) {
              item.mapSearchUrl = originalPlace.mapSearchUrl;
            }
          });
        });
      } catch (geminiError) {
        console.warn('[TripOS] Gemini generation failed, falling back to mock planner:', geminiError.message);
      }
    } else {
      console.log('[TripOS] GEMINI_API_KEY not found. Skipping AI generation.');
    }

    // 3. Fallback to mock planner
    if (!itinerary) {
      console.log(`[TripOS] Using fallback local planner...`);
      // We pass the candidatePlaces to the fallback planner so it uses the real Google places if available!
      itinerary = await generateItinerary({ ...userInput, _overridePlaces: candidatePlaces });
      isGeminiGenerated = false;
    }

    // 4. Attach metadata
    itinerary._meta = {
      isGeminiGenerated,
      isGooglePlacesUsed,
      source: isGeminiGenerated ? 'gemini' : 'fallback',
      placeSource: isGooglePlacesUsed ? 'google_places' : 'fallback'
    };

    return res.status(200).json(itinerary);
  } catch (error) {
    next(error);
  }
}

async function replanTrip(req, res, next) {
  try {
    const { existingItinerary, eventType, completedPlaces, currentTime, userConstraints } = req.body;
    
    if (!existingItinerary || !eventType) {
      return res.status(400).json({ error: 'Missing required replan parameters.' });
    }

    const destination = existingItinerary.tripSummary?.destination;
    let candidatePlaces = [];

    // Attempt to get cached Google Places or Fallback places
    const cacheKey = `${destination}_`; // We could append interests if we had them, defaulting to generic for now
    const cached = cache.get(cacheKey);
    if (cached) {
      candidatePlaces = cached;
    } else {
      candidatePlaces = await getPlacesForDestination(destination);
    }

    let replanResponse;

    if (process.env.GEMINI_API_KEY) {
      try {
        console.log(`[TripOS] Attempting Gemini AI Replanning for event: ${eventType}...`);
        replanResponse = await replanItineraryWithGemini(existingItinerary, eventType, candidatePlaces);
        console.log(`[TripOS] Gemini AI Replanning successful!`);
      } catch (geminiError) {
        console.warn('[TripOS] Gemini replanning failed, falling back to heuristic replanner:', geminiError.message);
      }
    }

    if (!replanResponse) {
      console.log(`[TripOS] Using fallback heuristic replanner for event: ${eventType}...`);
      replanResponse = fallbackReplanItinerary(existingItinerary, eventType, candidatePlaces);
    }

    // Preserve meta
    replanResponse.updatedItinerary._meta = existingItinerary._meta;

    return res.status(200).json(replanResponse);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  planTrip,
  replanTrip
};
