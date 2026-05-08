# TripOS - Technical Context & System Documentation

## 1. Project Vision
TripOS is a **Smart Travel Planning & Experience Engine** designed to solve the complexity of real-world travel logistics. Unlike a generic chatbot, TripOS is a structured reasoning engine that combines **Google Gemini AI** for intelligence, **Google Maps Platform** for real-world discovery, and a **Modular Agent Architecture** for service fulfillment.

## 2. Core Architecture
TripOS is built on a modern MERN stack (minus MongoDB for the current phase) with a focus on **Resiliency** and **Fail-Safe** operation.

- **Frontend**: Vite + React + Tailwind CSS (v4). Uses a "Premium UI" design system with glassmorphism and custom animations.
- **Backend**: Node.js + Express. Orchestrates multiple services and manages a multi-tier fallback system.
- **Intelligence**: Google Gemini 2.5 Flash for high-speed, structured JSON generation.
- **Data Source**: Google Places & Geocoding APIs with an in-memory TTL caching layer.
- **Deployment**: Optimized for single-service deployment on **Google Cloud Run**.

---

## 3. Key Technical Features

### 🧠 Dynamic Planning Engine
- **Constraint-Aware**: The engine respects over 15+ user constraints (e.g., `vegetarian`, `low walking`, `rain safe`).
- **Structured Output**: Unlike text-based AI, TripOS enforces a strict JSON schema, ensuring 100% UI compatibility and deterministic behavior.
- **Global Reach**: If real-world API data is missing for a city, the engine falls back to Gemini's internal knowledge to maintain service continuity.

### 🔄 Real-Time Replanning (Plan B)
- **Differential Mutations**: Instead of regenerating a trip from scratch, the `replan` endpoint surgically modifies the remaining part of an itinerary based on events like `RAIN_MODE`, `LATE_START`, or `LOW_ENERGY`.
- **Differential UI**: A "What Changed" panel visually explains the modifications (e.g., swapping a park for a museum due to rain).

### 🤖 Service Agent Layer
- **Registry Pattern**: A modular `AgentRegistry` hosts mock demo adapters for **Zomato**, **Swiggy**, **Rapido**, and **Hotel** services.
- **Delegation Logic**: The backend can delegate specific tasks (e.g., "Find food near current location") to specialized agents, returning structured recommendations with confidence scores.

### 🛡️ Resiliency & Security
- **Triple-Tier Fallback**:
  1. Primary: Google Maps + Gemini AI.
  2. Secondary: Heuristic Planner + Gemini AI.
  3. Tertiary: Heuristic Planner + Local Mock Data.
- **Security Middleware**: Includes `express-rate-limit`, restricted CORS origins, and request body size limits.
- **Sanitization**: All user inputs are sanitized before inclusion in AI prompts to prevent injection.

---

## 4. Data Flow (Request Lifecycle)
1. **Frontend**: User submits "Trip DNA" (Destination, Budget, Constraints).
2. **Backend Controller**: 
   - Sanitizes input.
   - Checks **In-Memory Cache** for place candidates.
   - Calls **Google Geocoding** (if needed) to get coordinates.
   - Calls **Google Places** to find real-world landmarks/restaurants.
3. **Intelligence Layer**: Passes candidate places + user preferences to **Gemini AI**.
4. **Reasoning**: Gemini generates a structured, day-wise itinerary optimized for the user's "Experience Mode".
5. **Response**: Backend attaches metadata (source badges, scores) and returns the JSON.
6. **UI**: Frontend renders a premium timeline with a **Trip Health Score** dashboard.

---

## 5. Technical Highlights for Evaluators

### 📍 Why it is NOT a Chatbot
- **Schema-First**: All interactions are via validated JSON models.
- **Stateful**: The app maintains the "State" of the trip, allowing for surgical replanning.
- **Discovery-Driven**: It uses the Google Maps database as its ground truth for place discovery, not just LLM training data.

### 🔋 Intelligence Metrics
- **Trip Health Score**: A heuristic scoring system calculating:
  - **Preference Match**: How well it fits the user's interests.
  - **Budget Fit**: Adherence to the financial constraint.
  - **Travel Efficiency**: Optimized routes to minimize travel time.
  - **Weather Safety**: Success of the Rain-Proof logic.

### 🏗️ Directory Structure
```text
/tripos
├── client/              # Vite + React Frontend
│   ├── src/components/  # Premium UI Components (Timeline, Scores, etc.)
│   └── src/api/         # API abstraction layer
├── server/              # Express Backend
│   ├── src/agents/      # Mock Service Agents (Zomato, Rapido, etc.)
│   ├── src/services/    # Core Logic (Gemini, Google Maps, Replanner)
│   ├── src/middleware/  # Security, Validation, Error Handling
│   └── src/utils/       # Caching, Score Calculation, API Helpers
└── README.md            # Deployment & Setup Guide
```

---

## 6. Project Maturity (Checklist)
- [x] **Secure**: API keys handled via `.env`, rate limiting active.
- [x] **Scalable**: Stateless backend ready for Cloud Run horizontal scaling.
- [x] **Global**: Supports any destination worldwide via Gemini-fallback.
- [x] **Interactive**: Real-time replanning and agent delegation implemented.
- [x] **Verified**: Automated API tests passing.

---
**TripOS represents a complete, production-hardened implementation of a next-generation travel intelligence engine.**
