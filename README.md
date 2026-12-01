# KenyaMatch - Location-Based Dating App for Kenya

A Next.js app for location-based matchmaking focused on Kenya. Users create profiles, share GPS location (or county), discover nearby people, like/match, and chat.

## Features
- User auth (Supabase)
- Profile setup (name, age, bio, county, tribe, religion, interests)
- GPS location tracking with PostGIS nearby queries
- Matching algorithm (distance, age, gender, county filters)
- Real-time chat (Supabase Realtime - extend as needed)
- Photo uploads (Supabase Storage - add later)
- Safety/report system (schema ready)
- Premium/subscriptions (optional, integrate M-Pesa later)

## Kenya Localization
- County filters: Nairobi, Mombasa, Kisumu, Kiambu, etc.
- Tribe, religion, lifestyle modes (student/professional/church)
- Sheng-friendly UI ready
- M-Pesa payment integration placeholder

## Tech Stack
- Frontend: Next.js 16 (App Router) + Tailwind + TypeScript
- Backend/DB: Supabase (Postgres + PostGIS + Auth + Realtime + Storage)
- Hosting: Netlify (frontend) + Supabase

## Setup
1. Create a free Supabase project at supabase.com
2. Run the SQL in `supabase/schema.sql` in the Supabase SQL editor (enable PostGIS)
3. Get your Project URL and Anon Key
4. Create `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
5. `npm install`
6. `npm run dev`

## Deploy to Netlify
- Connect this GitHub repo to Netlify
- Set the same env vars in Netlify dashboard
- Deploy (uses netlify.toml with Next.js plugin)

## Next Steps
- Implement full swipe UI
- Photo upload to Supabase Storage
- Real-time chat UI
- Notifications
- M-Pesa premium features
- Report/block system UI
- Filters UI (distance, age, county, tribe)

MIT License - build something great for Kenya!
