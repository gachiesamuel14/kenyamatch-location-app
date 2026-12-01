# KenyaMatch — Location-based Dating for Kenya

Connect with people nearby using GPS / county matching. Built for Kenyans.

**Stack:** Vite + React + React Router  
**Hosting:** Netlify (ready)  
**Next steps:** Supabase (Auth, Postgres + PostGIS, Storage, Realtime chat)

## Features in this MVP

- User profiles (name, age, county, bio, interests)
- Browser Geolocation + Haversine distance calculation
- Discover / swipe UI with county + distance filters
- Full list of 47 Kenyan counties
- Matches list + basic chat (local state)
- Safety messaging throughout
- Mobile-friendly dark UI with Kenya orange accent

## Quick Start (local)

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Netlify

1. Push this repo to GitHub (already done).
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Select this repository.
4. Build settings are already in `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy. Your site will be live in under a minute.

Optional: set a custom domain later (e.g. kenyamatch.co.ke or your preferred name).

## Adding real backend (recommended next)

1. Create a free project at [supabase.com](https://supabase.com).
2. Enable Auth (email + Google/Apple if desired).
3. Create tables: `profiles`, `likes`, `matches`, `messages`.
4. Add PostGIS extension for real location queries (`ST_DWithin`).
5. Use Supabase Storage for profile photos.
6. Use Realtime for live chat.
7. Add environment variables in Netlify:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

Then replace the mock data and local state with Supabase client calls.

## M-Pesa / Premium (later)

- Integrate Daraja API or a provider like IntaSend / Paystack for M-Pesa STK push.
- Premium filters, unlimited likes, profile boost, verified badge, etc.

## Safety notes built into the product

- Public-meet reminders
- Report / block placeholders (wire to backend later)
- Age 18+ enforcement on profile form
- Clear messaging about never sending money

---

Made for the Kenyan market. Feel free to rebrand (Karibu, Jirani, Pendo Mtaani, etc.).