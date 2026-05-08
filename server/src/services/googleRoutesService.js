/**
 * Calculates the great-circle distance between two points on the Earth's surface
 * using the Haversine formula. Returns distance in kilometers.
 */
function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distance in km
  return d;
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * Estimates travel time in minutes between two places using distance and an assumed city speed.
 */
function estimateTravelTime(placeA, placeB) {
  if (!placeA || !placeB || !placeA.lat || !placeA.lng || !placeB.lat || !placeB.lng) {
    return 20; // Default fallback time in mins
  }

  const distKm = haversineDistance(placeA.lat, placeA.lng, placeB.lat, placeB.lng);
  
  // Assume average inner-city travel speed of 20 km/h
  const speedKmh = 20;
  const hours = distKm / speedKmh;
  const mins = Math.round(hours * 60);

  // Minimum travel time 5 mins, add 5 mins for parking/walking overhead
  return Math.max(5, mins + 5);
}

module.exports = {
  estimateTravelTime
};
