
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

console.log("API KEY loaded:", !!process.env.FOOTBALL_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());

// ===============================
// CONFIGURATION
// ===============================

const API_KEY = process.env.FOOTBALL_API_KEY;
const API_URL = "https://v3.football.api-sports.io";

const cache = new Map();

const CACHE_DURATION = {
  games: 5 * 60 * 1000,       // 5 minutes
  squad: 6 * 60 * 60 * 1000,  // 6 hours
  players: 6 * 60 * 60 * 1000 // 6 hours
};

// ===============================
// CACHE + API FUNCTION
// ===============================

async function fetchFootballAPI(endpoint, cacheType) {

  // Check cache
  const cached = cache.get(endpoint);

  if (cached && Date.now() < cached.expiry) {
    console.log("CACHE HIT:", endpoint);
    return cached.data;
  }

  console.log("API REQUEST:", endpoint);

  // Send request to API-Football
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "x-apisports-key": API_KEY
    }
  });

  const result = await response.json();

  // Check errors
  if (
    !response.ok ||
    (result.errors && Object.keys(result.errors).length > 0)
  ) {
    throw new Error(
      JSON.stringify(result.errors || result.message || "API error")
    );
  }

  // Save successful response
  cache.set(endpoint, {
    data: result,
    expiry: Date.now() + CACHE_DURATION[cacheType]
  });

  console.log("CACHE SAVED:", endpoint);

  return result;
}

// ===============================
// 1. GAMES
// ===============================

app.get("/api/games", async (req, res) => {
  try {
    const date = req.query.date || new Date().toLocaleDateString("en-CA", {
      timeZone: "Africa/Casablanca"
    });

    const result = await fetchFootballAPI(
      `/fixtures?date=${encodeURIComponent(date)}&timezone=Africa/Casablanca`,
      "games"
    );

    res.json({
      data: result.response || []
    });

  } catch (error) {
    console.error("Games API Error:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// 2. CURRENT SQUAD
// ===============================

app.get("/api/squad", async (req, res) => {
  try {
    const team = req.query.team || 33;

    const result = await fetchFootballAPI(
      `/players/squads?team=${encodeURIComponent(team)}`,
      "squad"
    );

    res.json({
      data: result.response || []
    });

  } catch (error) {
    console.error("Squad API Error:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// 3. PLAYERS STATISTICS
// ===============================

app.get("/api/players", async (req, res) => {
  try {
    const team = req.query.team || 33;
    const season = req.query.season || 2024;
    const page = req.query.page || 1;

    const result = await fetchFootballAPI(
      `/players?team=${encodeURIComponent(team)}&season=${encodeURIComponent(season)}&page=${encodeURIComponent(page)}`,
      "players"
    );

    res.json({
      data: result.response || [],
      paging: result.paging
    });

  } catch (error) {
    console.error("Players API Error:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

// ===============================
// 4. START SERVER
// ===============================

app.listen(3000, () => {
  console.log("Football API running on port 3000");
});
