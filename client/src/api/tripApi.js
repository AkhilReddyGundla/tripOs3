/**
 * Calls the backend API to generate a trip plan based on user preferences.
 * 
 * @param {Object} tripData - The formData from the frontend containing destination, budget, etc.
 * @returns {Promise<Object>} The generated itinerary JSON.
 */
export async function planTrip(tripData) {
  const response = await fetch('/api/trip/plan', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(tripData)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw errorData.messages || errorData.message || 'Failed to generate trip plan.';
  }

  return response.json();
}

/**
 * Calls the backend API to replan an existing itinerary based on a new event constraint.
 * 
 * @param {Object} payload - The replan payload { existingItinerary, eventType }
 * @returns {Promise<Object>} The replan response JSON containing updatedItinerary and diffs.
 */
export async function replanTrip(payload) {
  const response = await fetch('/api/trip/replan', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw errorData.messages || errorData.message || 'Failed to replan itinerary.';
  }

  return response.json();
}
