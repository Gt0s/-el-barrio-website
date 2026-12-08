# El Barrio Street Food – Website
 
A responsive website for **El Barrio**, a street-food restaurant in Patras, Greece (smashed burgers, hot dogs, crepes). Visitors can browse the full menu, see whether the shop is open right now, and read live Google reviews.
 
![Home page](screenshots/home.png)
 
## Features
 
- **Live Google reviews** – an Express backend fetches the latest reviews from the Google Places API, so the API key stays on the server and is never exposed in the browser
- **Open / closed indicator** – calculated in Athens time from the shop's opening hours (Tue–Sun, 13:00–02:00), including the overnight close, with a countdown to opening
- **Full menu** – categories (Burgers, Crepes, Hot Dogs & Potatoes, Club Sandwiches, Drinks), prices, best-seller badges and add-ons per item
- **Mobile-first design** – custom mobile menu, tested on phone and desktop
- **Offers and About pages**, Instagram and phone links, cookie-consent banner
- Animations with Motion, styling with Tailwind CSS
 
| Menu | Mobile |
|---|---|
| ![Menu](screenshots/menu.png) | ![Mobile](screenshots/mobile.png) |
 
## Tech stack
 
| Part | Tools |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS, Motion, Lucide icons |
| Backend | Node.js, Express (serves the site and the `/api/reviews` endpoint) |
| Data | Google Places API (New) |
 
## Run locally
 
Requires Node.js 20+.
 
```bash
npm install
cp .env.example .env      # then add your Google Places key and Place ID
npm run dev               # http://localhost:3000
```
 
Production build:
 
```bash
npm run build
npm start
```
 
### Environment variables
 
| Variable | Purpose |
|---|---|
| `GOOGLE_PLACES_API_KEY` | Google Places API key (server-side only) |
| `GOOGLE_PLACES_PLACE_ID` | Place ID of the restaurant on Google Maps |
 
Without these the site still works; only the reviews section shows an error.
 
## Project structure
 
```
├── server.ts              # Express server + /api/reviews endpoint
├── src/
│   ├── App.tsx            # layout, navigation, open/closed logic, reviews, offers
│   └── components/Menu.tsx  # menu data and menu page
├── public/                # logo and icons
└── .env.example           # required environment variables
```
 
---
 - Product photos are placeholder stock images from Unsplash, to be replaced with the shop's own photos
**Dimitrios Giannatos** · [LinkedIn](https://www.linkedin.com/in/jim-gtos) · [GitHub](https://github.com/Gt0s)
 
