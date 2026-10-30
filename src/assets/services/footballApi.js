
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
console.log("API KEY loaded:", !!process.env.FOOTBALL_API_KEY);

const app = express();
app.use(cors());

app.get("/api/games", async (req, res) => {
  try {
    const date = req.query.date || new Date().toLocaleDateString("en-CA", {
      timeZone: "Africa/Casablanca"
    });

    const response = await fetch(
      `https://v3.football.api-sports.io/fixtures?date=${date}&timezone=Africa/Casablanca`,
      {
        headers: {
          "x-apisports-key": process.env.FOOTBALL_API_KEY
        }
      }
    );

    const result = await response.json();

    if (result.errors && Object.keys(result.errors).length > 0) {
      return res.status(400).json({ error: result.errors });
    }

    res.json({ data: result.response || [] });

  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log("Football API running on port 3000");
});
