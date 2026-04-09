import 'dotenv/config';
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/reviews", async (req, res) => {
    try {
      const placeId = process.env.GOOGLE_PLACES_PLACE_ID;
      const apiKey = process.env.GOOGLE_PLACES_API_KEY;

      if (!placeId || !apiKey) {
        return res.status(500).json({ error: "Google Places API credentials are not configured. Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACES_PLACE_ID in your .env file." });
      }

      const response = await fetch(
        `https://places.googleapis.com/v1/places/${placeId}`,
        {
          headers: {
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': 'reviews',
            'Accept-Language': 'el'
          }
        }
      );

      if (!response.ok) {
        const body = await response.text();
        throw new Error(`Google API error ${response.status}: ${body}`);
      }

      const data = await response.json();

      const reviews = (data.reviews || []).map((review: any) => ({
        author_name: review.authorAttribution?.displayName || "",
        rating: review.rating,
        text: review.text?.text || "",
        relative_time_description: review.relativePublishTimeDescription || "",
        profile_photo_url: review.authorAttribution?.photoUri || ""
      }));

      res.json({ reviews });
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: String(error) });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
