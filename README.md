# Dho Express — Logistics Landing Page

Modern logistics & transport company website built with **React**, **Vite**, and **Tailwind CSS v4**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Google Maps (location picker)

1. Copy `.env.example` to `.env`
2. Add your key: `VITE_GOOGLE_MAPS_API_KEY=...`
3. In [Google Cloud Console](https://console.cloud.google.com/), enable **Maps JavaScript API** and **Places API**

From/To fields will show Google address suggestions. Without a key, users can still type addresses manually.

## Dummy API

| Data | Source |
|------|--------|
| Services, team, stats | Local mock (`src/services/api.js`) |
| Blog posts | [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) |
| Contact form | POST to JSONPlaceholder (simulated success) |

Replace these with your backend endpoints in `src/services/api.js` when ready.

## Project structure

```
src/
  components/   # Header, Hero, Services, About, Team, Contact, Blog, Footer
  services/     # API layer (swap for real backend later)
  App.jsx
  index.css     # Tailwind theme (brand green + gold accent)
```

## Build for production

```bash
npm run build
npm run preview
```
