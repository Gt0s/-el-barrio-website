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
        // Return mock data if keys are not set, so the UI doesn't break
        return res.json({
          reviews: [
            {
              author_name: "Βούλα Δελφάκη",
              rating: 5,
              text: "Παρήγγειλα πρόσφατα από το κατάστημα και έμεινα πολύ ευχαριστημένη. Η κρέπα που δοκίμασα ήταν πολύ νόστιμη, με ποιοτικά υλικά και πολύ καλή εξυπηρέτηση. Σίγουρα θα ξαναπαραγγείλω. Καλή αρχή και καλές δουλειές!",
              relative_time_description: "πριν 1 μήνα",
              profile_photo_url: ""
            },
            {
              author_name: "Γιάννης Σπυρόπουλος",
              rating: 5,
              text: "Όλα υπέροχα! Το καλύτερο φαγητό στην περιοχή. Συνεχίστε έτσι δυναμικά!",
              relative_time_description: "πριν 2 μήνες",
              profile_photo_url: ""
            },
            {
              author_name: "Σταματία Μ.",
              rating: 5,
              text: "Άμεση εξυπηρέτηση, καθαρό μαγαζί και μεγάλες ποσότητες με ποιοτικά υλικά!",
              relative_time_description: "πριν 3 μήνες",
              profile_photo_url: ""
            },
            {
              author_name: "Νίκος Ντάκος",
              rating: 5,
              text: "Το καλύτερο street food της πόλης!! Δεν το αλλάζω με τίποτα.",
              relative_time_description: "πριν 4 μήνες",
              profile_photo_url: ""
            },
            {
              author_name: "Μαρία Κ.",
              rating: 5,
              text: "Φοβερό μπέργκερ, ζουμερό μπιφτέκι και οι πατάτες τραγανές. Το προτείνω ανεπιφύλακτα!",
              relative_time_description: "πριν 1 εβδομάδα",
              profile_photo_url: ""
            },
            {
              author_name: "Γιώργος Π.",
              rating: 5,
              text: "Πολύ ωραίος χώρος και ευγενικό προσωπικό. Οι μερίδες είναι τεράστιες και χορταστικές.",
              relative_time_description: "πριν 2 εβδομάδες",
              profile_photo_url: ""
            },
            {
              author_name: "Ελένη Μ.",
              rating: 5,
              text: "Από τα καλύτερα μαγαζιά για γρήγορο φαγητό. Η ποιότητα των υλικών φαίνεται σε κάθε μπουκιά.",
              relative_time_description: "πριν 1 μήνα",
              profile_photo_url: ""
            },
            {
              author_name: "Κώστας Α.",
              rating: 5,
              text: "Τέλεια εξυπηρέτηση και πολύ γρήγορο delivery. Το φαγητό ήρθε ζεστό και πεντανόστιμο.",
              relative_time_description: "πριν 3 εβδομάδες",
              profile_photo_url: ""
            },
            {
              author_name: "Δημήτρης Τ.",
              rating: 5,
              text: "Δοκίμασα το club sandwich και ήταν απλά εξαιρετικό. Σίγουρα το νέο μου στέκι!",
              relative_time_description: "πριν 2 μήνες",
              profile_photo_url: ""
            },
            {
              author_name: "Άννα Σ.",
              rating: 5,
              text: "Καταπληκτικές γεύσεις και πολύ καλές τιμές για την ποιότητα που προσφέρουν. Μπράβο σας!",
              relative_time_description: "πριν 5 μήνες",
              profile_photo_url: ""
            }
          ]
        });
      }

      // Fetch from Google Places API (New)
      // Using the Places API (New) endpoint
      const response = await fetch(
        `https://places.googleapis.com/v1/places/${placeId}?fields=reviews&languageCode=el`,
        {
          headers: {
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': 'reviews'
          }
        }
      );

      if (!response.ok) {
        throw new Error(`Google API error: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Filter for 4 and 5 star reviews
      const filteredReviews = (data.reviews || []).filter(
        (review: any) => review.rating >= 4
      );

      // Map to a consistent format
      const mappedReviews = filteredReviews.map((review: any) => ({
        author_name: review.authorAttribution?.displayName || "Anonymous",
        rating: review.rating,
        text: review.text?.text || "",
        relative_time_description: review.relativePublishTimeDescription || "",
        profile_photo_url: review.authorAttribution?.photoUri || ""
      }));

      res.json({ reviews: mappedReviews });
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ error: "Failed to fetch reviews" });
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
