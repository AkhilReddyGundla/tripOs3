const { fetchWithTimeout } = require('../utils/apiHelper');

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

const SYSTEM_PROMPT = `You are TripOS, a constraint-aware travel planning engine.
You are not a generic chatbot.
You must generate practical, optimized, day-wise travel itineraries using ONLY the provided candidate places, route/travel context, and user constraints.

Rules:
1. Return valid JSON only.
2. Do not include markdown (no \`\`\`json block). Just return the raw JSON object.
3. If "Candidate Places" are provided, do not invent place names outside that list. If "Candidate Places" is empty, use your internal knowledge to suggest real places.
4. Respect user constraints strictly.
5. Prefer lower travel time between places.
6. Avoid outdoor places when rain mode is active.
7. Avoid high-walking places when low-energy or senior-friendly mode is active.
8. Keep the trip within budget as much as possible.
9. Explain every major planning decision in 'whyThisPlan'.
10. If constraints conflict, mention the conflict in 'warnings'.
11. Optimize for real user experience, not maximum number of places.

Output schema must be an object with:
- tripSummary: { destination, days, budget, totalEstimatedCost, planningStrategy: "Gemini AI Engine", experienceMode }
- scores: { preferenceMatch, budgetFit, travelEfficiency, constraintSatisfaction, weatherSafety, accessibilityFit, serviceReadiness } (all 0-100)
- days: array of { day (number), theme (string), summary (string), items: array of places }
- Place item schema: { id, time, placeName, category, reason, estimatedCost, estimatedTravelTimeFromPrevious, estimatedDuration, constraintTags (array), experienceTags (array), mapSearchUrl, priority }
- whyThisPlan: array of strings
- warnings: array of strings
- assumptions: array of strings`;

async function generateItineraryWithGemini(userInput, candidatePlaces) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not defined');
  }

  // Trim candidate places to save tokens
  const trimmedPlaces = candidatePlaces.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    cost: p.estimatedCost,
    duration: p.estimatedDuration,
    type: p.indoorOutdoor,
    walking: p.walkingLevel,
    tags: p.tags
  }));

  const userPrompt = `
User Input:
${JSON.stringify(userInput, null, 2)}

Candidate Places available in ${userInput.destination}:
${JSON.stringify(trimmedPlaces, null, 2)}

Please generate the structured JSON itinerary now.
`;

  const payload = {
    system_instruction: {
      parts: [{ text: SYSTEM_PROMPT }]
    },
    contents: [
      {
        role: "user",
        parts: [{ text: userPrompt }]
      }
    ],
    generationConfig: {
      temperature: 0.2, // Low temp for more structured/deterministic output
      response_mime_type: "application/json"
    }
  };

  const response = await fetchWithTimeout(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    timeout: 10000 // 10s for Gemini
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const textOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!textOutput) {
    throw new Error('No text output found in Gemini response');
  }

  // Clean markdown if it leaked through despite response_mime_type
  let cleanJsonStr = textOutput.trim();
  if (cleanJsonStr.startsWith('```json')) {
    cleanJsonStr = cleanJsonStr.replace(/^```json/, '').replace(/```$/, '').trim();
  } else if (cleanJsonStr.startsWith('```')) {
    cleanJsonStr = cleanJsonStr.replace(/^```/, '').replace(/```$/, '').trim();
  }

  const parsedItinerary = JSON.parse(cleanJsonStr);
  
  // Basic sanity check
  if (!parsedItinerary.tripSummary || !parsedItinerary.days) {
    throw new Error('Gemini returned JSON but it is missing core schema requirements');
  }

  return parsedItinerary;
}

const REPLAN_SYSTEM_PROMPT = `You are TripOS, a constraint-aware real-time travel replanning engine.
You will be given:
1. An existing itinerary (JSON).
2. A new Event Type constraint (e.g. RAIN_MODE, LOW_ENERGY, etc.).
3. A list of candidate places.

Your task is to safely MUTATE the existing itinerary.
If "Candidate Places" are provided, you MUST use ONLY those places for substitutions.
If "Candidate Places" is EMPTY, use your internal knowledge to find suitable replacements in the same destination.

Rules:
1. Return valid JSON only (no markdown).
2. Preserve places that still fit the constraints.
3. Remove places that conflict with the new Event Type.
4. Add places to fill gaps.
5. Calculate new scores based on the updated plan.
6. If using internal knowledge, mention it in updatedItinerary.assumptions.

Required Output Schema:
{
  "updatedItinerary": { ...same schema as before... },
  "changeSummary": [ { "change": string, "reason": string, "impact": string } ],
  "removedPlaces": [ { "placeName": string, "reason": string } ],
  "addedPlaces": [ { "placeName": string, "reason": string } ],
  "preservedPlaces": [ { "placeName": string, "reason": string } ],
  "suggestedAgentActions": [],
  "newScores": { ...same schema as before... }
}`;

async function replanItineraryWithGemini(existingItinerary, eventType, candidatePlaces) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not defined');

  const trimmedPlaces = candidatePlaces.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    cost: p.estimatedCost,
    duration: p.estimatedDuration,
    type: p.indoorOutdoor,
    walking: p.walkingLevel,
    tags: p.tags
  }));

  const userPrompt = `
Event Type: ${eventType}

Existing Itinerary:
${JSON.stringify(existingItinerary, null, 2)}

Candidate Places:
${JSON.stringify(trimmedPlaces, null, 2)}

Please generate the structured JSON replan response now.`;

  const payload = {
    system_instruction: { parts: [{ text: REPLAN_SYSTEM_PROMPT }] },
    contents: [ { role: "user", parts: [{ text: userPrompt }] } ],
    generationConfig: { temperature: 0.2, response_mime_type: "application/json" }
  };

  const response = await fetchWithTimeout(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    timeout: 12000 // 12s for replanning
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  const textOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!textOutput) throw new Error('No text output found in Gemini response');

  let cleanJsonStr = textOutput.trim();
  if (cleanJsonStr.startsWith('```json')) cleanJsonStr = cleanJsonStr.replace(/^```json/, '').replace(/```$/, '').trim();
  else if (cleanJsonStr.startsWith('```')) cleanJsonStr = cleanJsonStr.replace(/^```/, '').replace(/```$/, '').trim();

  const parsedResponse = JSON.parse(cleanJsonStr);
  if (!parsedResponse.updatedItinerary || !parsedResponse.changeSummary) {
    throw new Error('Gemini returned JSON but it is missing replan schema requirements');
  }

  return parsedResponse;
}

module.exports = {
  generateItineraryWithGemini,
  replanItineraryWithGemini
};
