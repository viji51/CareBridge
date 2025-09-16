
# CareBridge — In‑Home Caregiver Booking Platform (Polished)
**Short description**: CareBridge helps families find, compare and book verified in-home caregivers with transparent pricing, reviews and scheduling.

## What I changed / polished
- Professional logo and favicon added.
- Improved responsive hero with CTA and featured card.
- Refined styles, button hover, and layout for a modern, clean UI.
- README updated with deploy and resume blurb.
- Project contains client (React + Vite + Tailwind) and server (Node/Express) with seed data.

## Resume blurb
**CareBridge — Full‑Stack Caregiver Booking Platform** — Built a full-stack web application (React, Node.js, Express, MongoDB) to help users find, filter and book verified in-home caregivers. Implemented authentication, profile management, bookings, and admin seed data. Focused on UX polish, responsive design, and real-world problem solving.

## Run locally (client)
1. cd client
2. npm install
3. npm run dev
(Ensure server is running for full functionality.)

## Run server
1. cd server
2. npm install
3. copy .env.example to .env and set values
4. node src/seed.js  # seeds sample users/caregivers
5. node src/index.js

## Notes
This is a portfolio-ready codebase. Before submitting to recruiters, run audit, add unit tests, and host client on Vercel/Netlify and server on Render/Heroku.


## Deployment (Render + Vercel + MongoDB Atlas)
1. **MongoDB Atlas**: create a cluster and get the connection string. Set `MONGO_URI` and `JWT_SECRET` in server `.env`.
2. **Render (Server)**: create a new Web Service from `server`, build command `npm i && npm run build || true`, start command `node src/index.js`. Add env: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`, `CLIENT_ORIGIN` (your Vercel URL).
3. **Vercel (Client)**: import `client` folder, set env `VITE_API_BASE` to your Render base URL.
4. Test: open your Vercel site, sign up users, book caregivers, and check Dashboard/Bookings.
