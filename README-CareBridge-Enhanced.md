# CareBridge – Full‑Stack Caregiver Appointment Portal (Enhanced)

A real‑world MERN web platform with authentication, caregiver profiles, search & filtering, and booking flow — now with a stronger UI and visuals.

## What's inside
- **Client (Vite + React + TailwindCSS)** – polished UI, hero illustration, accessible forms
- **Server (Express + MongoDB + JWT)** – auth, profiles, bookings, filtering
- **Seed script** – optional demo data
- **Images** – lightweight SVG hero & avatar

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas connection string)

## Quick start (2 terminals)

### 1) Server
```bash
cd server
cp .env.example .env   # set MONGODB_URI and JWT_SECRET
npm install
npm run dev            # or: npm start
```
Server runs on `http://localhost:4000` by default (see `src/index.js`).

### 2) Client
```bash
cd client
cp .env.example .env   # set VITE_API_URL=http://localhost:4000
npm install
npm run dev
```
Client runs on `http://localhost:5173`.

> Tip: If CORS issues occur, make sure `VITE_API_URL` matches your server origin exactly.

## One‑shot run with concurrently (optional)
Create a root `package.json` (in this folder):
```json
{
  "name": "carebridge-fullstack",
  "private": true,
  "scripts": {
    "dev": "npm --prefix server run dev & npm --prefix client run dev"
  }
}
```
Then run:
```bash
npm run dev
```

## Fix for “only 1 character can be typed”
The **Caregiver Profile** page is fully rewritten to robust controlled inputs that do **not** restrict length. If you previously saw only one character being accepted, this build ensures each `onChange` stores the **full** string value.

File replaced:
- `client/src/pages/CaregiverProfile.jsx`

## UI additions
- New hero section with illustration on Home
- Accessible form fields with hints, better spacing
- Default avatar if no photo URL

Assets:
- `client/src/assets/hero-care.svg`
- `client/src/assets/avatar-caregiver.svg`

## Production build
```bash
# build client
cd client && npm run build

# (serve /dist with any static host or behind your backend's static handler)
```

## Seeding demo data
```bash
cd server
npm run seed
```

## Folder structure
```
client/   # React app
server/   # Express + MongoDB API
```
