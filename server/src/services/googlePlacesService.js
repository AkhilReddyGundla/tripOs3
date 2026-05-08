const { fetchWithTimeout } = require('../utils/apiHelper');
const GOOGLE_PLACES_API_URL = 'https://maps.googleapis.com/maps/api/place/textsearch/json';

/**
 * Normalizes Google Places API response into our internal app shape
 */
function normalizePlace(googlePlace) {
  // Heuristics based on types
  const types = googlePlace.types || [];
  
  let category = 'attraction';
  if (types.includes('restaurant') || types.includes('cafe')) category = 'food';
  else if (types.includes('museum')) category = 'museum';
  else if (types.includes('shopping_mall')) category = 'shopping';
  else if (types.includes('park') || types.includes('natural_feature')) category = 'nature';
  else if (types.includes('hindu_temple') || types.includes('place_of_worship') || types.includes('landmark')) category = 'history';

  let indoorOutdoor = 'indoor';
  if (category === 'nature' || types.includes('amusement_park') || types.includes('campground')) {
    indoorOutdoor = 'outdoor';
  }

  let walkingLevel = 'medium';
  if (category === 'nature' || types.includes('amusement_park')) walkingLevel = 'high';
  if (category === 'food') walkingLevel = 'low';

  // Cost heuristic based on price_level (0-4)
  let estimatedCost = 500;
  if (googlePlace.price_level !== undefined) {
    estimatedCost = (googlePlace.price_level + 1) * 400; // e.g. price level 2 -> 1200
  } else if (category === 'nature') {
    estimatedCost = 0;
  }

  return {
    id: googlePlace.place_id,
    name: googlePlace.name,
    category,
    rating: googlePlace.rating,
    address: googlePlace.formatted_address,
    estimatedCost,
    estimatedDuration: '2 hours', // Default mock duration
    indoorOutdoor,
    walkingLevel,
    tags: [category, indoorOutdoor],
    mapSearchUrl: `https://www.google.com/maps/search/?api=1&query=${googlePlace.geometry.location.lat},${googlePlace.geometry.location.lng}&query_place_id=${googlePlace.place_id}`,
    lat: googlePlace.geometry.location.lat,
    lng: googlePlace.geometry.location.lng
  };
}

async function fetchCandidatePlaces(lat, lng, interests, destination) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_MAPS_API_KEY is not defined');
  }

  // We will construct a query combining the destination and top interests
  // to get a good mix of places. If no interests, just ask for top tourist attractions.
  let queryTerms = interests && interests.length > 0 ? interests.join(' OR ') : 'top attractions';
  let query = `${queryTerms} in ${destination}`;

  const url = `${GOOGLE_PLACES_API_URL}?query=${encodeURIComponent(query)}&location=${lat},${lng}&radius=10000&key=${apiKey}`;
  
  const response = await fetchWithTimeout(url, { timeout: 7000 });
  if (!response.ok) {
    throw new Error(`Places API failed: ${response.status}`);
  }

  const data = await response.json();
  
  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places API returned error status: ${data.status}`);
  }

  const results = data.results || [];
  
  // Filter out low rated places and take top 15
  const topPlaces = results
    .filter(p => p.rating && p.rating >= 4.0)
    .slice(0, 15)
    .map(normalizePlace);

  return topPlaces;
}

module.exports = {
  fetchCandidatePlaces
};
