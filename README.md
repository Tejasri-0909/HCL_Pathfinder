# PathFinder AI — Production Platform Architecture & Deployment Guide

PathFinder AI is an AI-powered personalized learning and career-path platform built with React, Node.js, Express, TypeScript, and MongoDB Atlas.

---

## Architecture Overview

```
                                  AUTHENTICATED CLIENT
                                (React + Vite + Tailwind)
                                            │
                                            ▼ (JWT / httpOnly Cookie)
                                 PATHFINDER AI REST API
                               (Express + TypeScript Monorepo)
                                            │
           ┌────────────────────────────────┼────────────────────────────────┐
           ▼                                ▼                                ▼
  Recommendation Engine            Learning Path Engine              PathFinder AI Advisor
(5-Strategy Scoring Model)       (Kahn's Topological DAG)        (Structured Context + LLM)
           │                                │                                │
           └────────────────────────────────┼────────────────────────────────┘
                                            ▼
                                     MongoDB Atlas
                              (Database: HCL_Pathfinder)
```

---

## Multi-Signal Recommendation Engine Weights

$$\text{Final Score} = 0.35 \cdot S_{\text{gap}} + 0.25 \cdot S_{\text{prereq}} + 0.20 \cdot S_{\text{goal}} + 0.15 \cdot S_{\text{nlp}} + 0.05 \cdot S_{\text{feedback}}$$

- **$S_{\text{gap}}$**: Skill Gap Score (relevance to user's missing skills).
- **$S_{\text{prereq}}$**: Prerequisite Readiness Score (validates DAG node dependencies & completion).
- **$S_{\text{goal}}$**: Goal Alignment Score (career path match).
- **$S_{\text{nlp}}$**: Content Similarity & NLP Score (TF-IDF + Compact Signature Vector).
- **$S_{\text{feedback}}$**: Learner Feedback Signal (adjusts for likes, dislikes, and difficulty feedback).

---

## Deployment Guide

### 1. Database Setup (MongoDB Atlas)
1. Create a MongoDB Atlas cluster and database `HCL_Pathfinder`.
2. Retrieve connection string: `mongodb+srv://<user>:<password>@cluster0.mongodb.net/?appName=Cluster0`.

### 2. Backend Deployment (Render / Railway / Heroku)
1. Environment variables to configure:
   ```env
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=mongodb+srv://...
   MONGODB_DATABASE=HCL_Pathfinder
   JWT_ACCESS_SECRET=your-32-char-access-secret
   JWT_REFRESH_SECRET=your-32-char-refresh-secret
   CORS_ORIGIN=https://your-frontend-app.vercel.app
   AI_PROVIDER=gemini
   AI_MODEL=gemini-1.5-flash
   AI_API_KEY=your-gemini-api-key
   ```
2. Build & Start commands:
   - Build: `npm run build --workspace=server`
   - Start: `node server/dist/app.js`

### 3. Frontend Deployment (Vercel / Netlify)
1. Build settings:
   - Root directory: `client`
   - Build command: `npm run build`
   - Output directory: `dist`
2. Environment variables:
   ```env
   VITE_API_URL=https://your-backend-api.onrender.com/api
   ```

---

## Local Development & Monorepo Commands

```bash
# Install dependencies
npm install

# Build all monorepo packages (@pathfinder/shared, @pathfinder/server, @pathfinder/client)
npm run build

# Start dev backend server (Port 5000)
npm run dev:server

# Start dev frontend client (Port 5173)
npm run dev:client
```
"# HCL_Pathfinder" 
