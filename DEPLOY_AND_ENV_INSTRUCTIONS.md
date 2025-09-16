CareBridge - Quick env & deployment instructions (generated)

Backend (.env)
- PORT=5000
- MONGO_URI=<your mongo atlas uri>
- JWT_SECRET=<a secure random string>
- CLIENT_ORIGIN=http://localhost:5173
- BACKEND_URL=http://localhost:5000
- SMTP_HOST=smtp.example.com     # optional: for email verification
- SMTP_PORT=587
- SMTP_USER=your-smtp-user
- SMTP_PASS=your-smtp-pass
- SMTP_FROM=no-reply@yourdomain.com

Frontend (.env - Vite)
Create client/.env with:
VITE_API_BASE=http://localhost:5000

Quick run locally:
1) In server:
   cd server
   npm install
   cp .env.example .env   (edit with your values)
   npm run dev

2) In client:
   cd client
   npm install
   npm run dev

If you want to deploy (recommended):
- Frontend: Vercel or Netlify. Set VITE_API_BASE to your backend public URL.
- Backend: Render / Railway / Heroku. Provide environment variables from .env.
- Database: MongoDB Atlas (whitelisted IPs allowed by your hosting provider).
