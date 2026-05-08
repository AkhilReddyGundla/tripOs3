const { fetchWithTimeout } = require('../utils/apiHelper');

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

const FALLBACK_SYSTEM_PROMPT = `You are a data provider for TripOS.
Your task is to generate a realistic list of candidate places for a given destination.
You must return ONLY a valid JSON array of objects.
Do not use markdown blocks. Return the raw JSON array.

Each object in the array MUST match this exact schema:
{
  "id": "string (unique identifier)",
  "name": "string (name of the place)",
  "category": "string (e.g. history, nature, food, shopping, museum, nightlife)",
  "estimatedCost": "number (cost in local currency, 0 for free)",
  "estimatedDuration": "string (e.g. '2 hours')",
  "indoorOutdoor": "string ('indoor' or 'outdoor')",
  "walkingLevel": "string ('low', 'medium', or 'high')",
  "familyFriendly": "boolean",
  "seniorFriendly": "boolean",
  "tags": ["string array of descriptive tags like 'history', 'photography', 'rain safe', 'indoor preferred'"],
  "mapSearchUrl": "string (a google maps search url)"
}

Generate exactly 10 diverse places.`;

async function getPlacesForDestination(destination) {
  if (!destination) return [];

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('[TripOS] GEMINI_API_KEY not set. Cannot dynamically generate fallback candidate places.');
    return [];
  }

  const payload = {
    system_instruction: { parts: [{ text: FALLBACK_SYSTEM_PROMPT }] },
    contents: [ { role: "user", parts: [{ text: `Generate candidate places for destination: ${destination}` }] } ],
    generationConfig: { temperature: 0.3, response_mime_type: "application/json" }
  };

  try {
    const response = await fetchWithTimeout(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      timeout: 10000
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const textOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!textOutput) return [];

    let cleanJsonStr = textOutput.trim();
    if (cleanJsonStr.startsWith('```json')) cleanJsonStr = cleanJsonStr.replace(/^```json/, '').replace(/```$/, '').trim();
    else if (cleanJsonStr.startsWith('```')) cleanJsonStr = cleanJsonStr.replace(/^```/, '').replace(/```$/, '').trim();

    return JSON.parse(cleanJsonStr);
  } catch (error) {
    console.warn(`[TripOS] Failed to dynamically generate fallback places for ${destination}:`, error.message);
    return [];
  }
}

module.exports = {
  getPlacesForDestination
};
