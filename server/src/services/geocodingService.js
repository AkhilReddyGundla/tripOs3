const { fetchWithTimeout } = require('../utils/apiHelper');
const GOOGLE_MAPS_API_URL = 'https://maps.googleapis.com/maps/api/geocode/json';

async function getCoordinates(destination) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    throw new Error('GOOGLE_MAPS_API_KEY is not defined');
  }

  const url = `${GOOGLE_MAPS_API_URL}?address=${encodeURIComponent(destination)}&key=${apiKey}`;
  
  const response = await fetchWithTimeout(url, { timeout: 5000 });
  if (!response.ok) {
    throw new Error(`Geocoding API failed: ${response.status}`);
  }

  const data = await response.json();
  
  if (data.status !== 'OK' || !data.results || data.results.length === 0) {
    throw new Error(`Geocoding failed for ${destination}: ${data.status}`);
  }

  const location = data.results[0].geometry.location;
  return {
    lat: location.lat,
    lng: location.lng,
    formattedAddress: data.results[0].formatted_address
  };
}

module.exports = {
  getCoordinates
};
