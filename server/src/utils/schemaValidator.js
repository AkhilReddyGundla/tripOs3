/**
 * Validates the incoming trip plan request payload.
 * Returns an array of error messages, or an empty array if valid.
 */
function validateTripPlanRequest(body) {
  const errors = [];

  if (!body.destination || typeof body.destination !== 'string') {
    errors.push('Destination is required and must be a string.');
  }

  if (!body.days || typeof body.days !== 'number' || body.days < 1) {
    errors.push('Days must be a positive number.');
  }

  if (!body.budget || typeof body.budget !== 'number' || body.budget < 1) {
    errors.push('Budget must be a positive number.');
  }

  if (!body.startTime || typeof body.startTime !== 'string') {
    errors.push('Start time is required.');
  }

  if (!body.experienceMode || typeof body.experienceMode !== 'string') {
    errors.push('Experience Mode is required.');
  }

  return errors;
}

module.exports = {
  validateTripPlanRequest
};
