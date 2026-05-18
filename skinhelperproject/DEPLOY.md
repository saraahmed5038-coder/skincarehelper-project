# Deployment Guide

This project has two parts:
- **Backend** (Node/Express) → deployed on [Render](https://render.com)
- **Frontend** (React/Vite) → deployed on [Vercel](https://vercel.com)

---

## Step 1 — Set up MongoDB Atlas (free)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a free **M0** cluster
3. Under **Database Access**, create a user with a password
4. Under **Network Access**, click "Allow Access from Anywhere" (0.0.0.0/0)
5. Click **Connect → Drivers** and copy your connection string:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/skincare-helper?retryWrites=true&w=majority
   ```

---

## Step 2 — Deploy Backend on Render

1. Push this project to a GitHub repository
2. Go to [render.com](https://render.com) and sign in with GitHub
3. Click **New → Web Service** and select your repo
4. Set these settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Under **Environment Variables**, add:
   | Key | Value |
   |-----|-------|
   | `MONGODB_URI` | Your Atlas connection string from Step 1 |
   | `ACCESS_TOKEN_SECRET` | Any long random string (e.g. `openssl rand -hex 32`) |
   | `REFRESH_TOKEN_SECRET` | Another long random string |
   | `OPENWEATHER_API_KEY` | From [openweathermap.org/api](https://openweathermap.org/api) (free) |
   | `CLIENT_URL` | Leave blank for now — fill in after Step 3 |
   | `NODE_ENV` | `production` |
6. Click **Deploy**. Once live, copy your Render URL (e.g. `https://skincare-helper-api.onrender.com`)

---

## Step 3 — Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New → Project** and import your repo
3. Set these settings:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite (auto-detected)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Under **Environment Variables**, add:
   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | `https://your-render-url.onrender.com/api` |
5. Click **Deploy**. Copy your Vercel URL (e.g. `https://skincare-helper.vercel.app`)

---

## Step 4 — Connect Frontend ↔ Backend

1. Go back to your **Render** service → Environment Variables
2. Set `CLIENT_URL` = your Vercel URL (e.g. `https://skincare-helper.vercel.app`)
3. Click **Save** — Render will redeploy automatically

---

## Done! ✅

Your app is now live. Test it by visiting your Vercel URL.
