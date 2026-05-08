# TripOS - Dynamic Travel Planning & Experience Engine

TripOS is a high-performance, constraint-aware travel planning engine designed to provide structured, real-world itineraries. Unlike a generic chatbot, TripOS uses a deterministic reasoning engine combined with real-world data from Google Maps and Gemini AI to build plans that respect budget, weather, and user energy levels.

## 🌟 Features

- **Intelligent Trip Planning**: Generate multi-day itineraries tailored to your interests and constraints.
- **Constraint-Based Logic**: Automatically filters places based on tags like `indoor preferred`, `low walking`, or `family friendly`.
- **Gemini Structured Reasoning**: Uses Gemini 2.5 Flash as a reasoning engine to output strictly structured JSON itineraries.
- **Google Maps Integration**: Live data discovery using Google Places, Geocoding, and Route logic.
- **Dynamic Real-Time Replanning**: Instant "Plan B" generation for events like `RAIN_MODE`, `LATE_START`, or `LOW_ENERGY`.
- **Trip Health Score**: Comprehensive 0-100 scoring system for Preference Match, Budget Fit, and Travel Efficiency.
- **Mock Service Agents**: Readiness for integration with Zomato, Swiggy, Rapido, and Hotel partners via a modular agent-registry.
- **Robust Fallback Mode**: Graceful degradation to local mock data if external APIs are unavailable.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS (Sky/Teal/Coral palette)
- **Backend**: Node.js, Express
- **AI Engine**: Google Gemini 2.5 Flash
- **Mapping & Data**: Google Places API, Google Geocoding API
- **Security**: express-rate-limit, CORS, Request sanitization
- **Efficiency**: In-memory TTL Caching

## 🌍 Google Services Integration

TripOS leverages the Google Cloud ecosystem for its core intelligence:
- **Gemini API**: Acts as the "Brain" for planning and replanning logic.
- **Places API**: Sources real-world candidates (museums, restaurants, parks) with ratings and pricing.
- **Geocoding API**: Resolves destination text into precise coordinates.
- **Cloud Run**: Optimized for containerized deployment on Google's serverless infrastructure.

## 🤖 Why TripOS is NOT a Chatbot

1. **Structured Data**: TripOS communicates via validated JSON schemas, ensuring 100% UI compatibility.
2. **Deterministic Discovery**: It uses real place candidates from Google Maps, not LLM hallucinations.
3. **Constraint Solver**: It applies hard logic for weather safety and accessibility.
4. **State Management**: It maintains the state of your trip, allowing for surgical mutations (replanning) rather than simple text chat.
5. **Service Readiness**: It includes a dedicated agent layer designed for transactional fulfillment (Zomato/Rapido integration).

## 🚀 Local Setup

1. **Clone and Install**:
   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```

2. **Environment Configuration**:
   Create a `server/.env` file:
   ```env
   GEMINI_API_KEY=your_gemini_key
   GOOGLE_MAPS_API_KEY=your_google_maps_key
   PORT=8080
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   ```

3. **Run Production Build**:
   ```bash
   npm run build
   ```

4. **Run Production Server**:
   ```bash
   npm start
   ```

## 🚀 Deployment (Google Cloud Run via GitHub)

TripOS is configured to deploy directly to Google Cloud Run using Cloud Buildpacks.

1. Go to **Google Cloud Console** > **Cloud Run**.
2. Click **Create Service** and choose **Continuously deploy from a repository**.
3. Select your GitHub repository: `https://github.com/AkhilReddyGundla/tripOs3`.
4. Cloud Build will automatically detect `package.json` and use the `gcp-build` script to build the React frontend and deploy the Express server.
5. Make sure to set the following Environment Variables in the Cloud Run UI:
   - `GEMINI_API_KEY=your_ai_studio_key`
   - `GOOGLE_MAPS_API_KEY=your_maps_key`
   - `CREDIT_ID=0UYPDGT4TC751JXJ`

## 🧪 Testing & API Samples

### Production Verification
To test the production-ready bundle locally:
1. Run `npm run build`
2. Run `npm start`
3. Open `http://localhost:8080` in your browser.
4. Verify that `/api/health` returns `ok`.
5. Verify that refreshing the page doesn't break the React routing.

### API Samples
Sample requests and responses are available in `server/samples/`:
- `plan-request.json`
- `plan-response.json`
- `replan-request.json`
- `agent-request.json`

### Run API Validation
```bash
npm test --prefix server
```

## 📸 Demo Walkthrough

### 1. The Perfect Input
- **Destination**: Hyderabad
- **Days**: 2
- **Budget**: 8000
- **Constraints**: Vegetarian, Low walking, Indoor preferred
- **Experience Mode**: Rain-Proof Plan

### 2. The Flow
1. **Generate**: Click "Generate Itinerary". TripOS fetches places from Google and uses Gemini to plan.
2. **Dashboard**: View the timeline, map URLs, and the **Trip Health Score** panel.
3. **Trigger Event**: Suddenly it rains? Click **"It started raining"**.
4. **Replan**: The "What Changed" panel shows outdoor parks being replaced by indoor museums.
5. **Logistics**: Click **"Need a ride"** to see a mock Rapido estimate.
6. **Dining**: Click **"Find food near me"** to see Zomato's top vegetarian recommendations.

---
*Note: Service agents (Zomato, Rapido, etc.) are currently implemented as mock demo adapters to demonstrate integration readiness.*
