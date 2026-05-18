# Skincare Helper System

A web app that helps users identify their skin type, track skincare routines, manage products, and receive AI-powered recommendations.

## Tech Stack
- Frontend: React 18 + Vite + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB

## Setup Instructions

1. Install dependencies for both client and server:
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```

2. Environment Variables:
   - Copy `server/.env.example` to `server/.env` and fill in the values.
   - Copy `client/.env.example` to `client/.env` and fill in the values.

3. Database Seeding:
   ```bash
   cd server && npm run seed
   ```

4. Run the app:
   - Client: `cd client && npm run dev`
   - Server: `cd server && npm run dev`

## Deployment
- Frontend: Automatically deployed via Vercel (see `client/vercel.json`).
- Backend: Automatically deployed via Render (see `render.yaml`).
