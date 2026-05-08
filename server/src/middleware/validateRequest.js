/**
 * Request validation middleware.
 * Handles validation for trip planning, replanning, and agent delegation.
 */
function validateRequest(req, res, next) {
  const { path, body } = req;
  const errors = [];

  if (path === '/plan') {
    if (!body.destination || typeof body.destination !== 'string' || body.destination.trim().length < 2) {
      errors.push('Valid destination is required.');
    }
    if (!body.days || typeof body.days !== 'number' || body.days < 1 || body.days > 14) {
      errors.push('Days must be a number between 1 and 14.');
    }
    if (!body.budget || typeof body.budget !== 'number' || body.budget < 1) {
      errors.push('Budget must be a positive number.');
    }
    if (!body.travellerType || typeof body.travellerType !== 'string') {
      errors.push('Traveller type is required.');
    }
  }

  if (path === '/replan') {
    if (!body.existingItinerary || typeof body.existingItinerary !== 'object') {
      errors.push('Existing itinerary is required for replanning.');
    }
    if (!body.eventType || typeof body.eventType !== 'string') {
      errors.push('Event type is required for replanning.');
    }
  }

  if (path === '/delegate') {
    if (!body.agentType || typeof body.agentType !== 'string') {
      errors.push('Agent type is required.');
    }
    if (!body.capability || typeof body.capability !== 'string') {
      errors.push('Capability is required.');
    }
    if (!body.context || typeof body.context !== 'object') {
      errors.push('Context object is required.');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: true, messages: errors });
  }

  next();
}

module.exports = { validateRequest };
