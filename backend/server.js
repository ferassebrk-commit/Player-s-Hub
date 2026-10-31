import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

const PORT = 3000;
const LEAGUE = "bl1";
const SEASON = 2026;

app.get("/api/games", async (req, res) => {
  try {
    const date =
      req.query.date ||
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Casablanca",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());

    const response = await fetch(
      `https://api.openligadb.de/getmatchdata/${LEAGUE}/${SEASON}`
    );

    if (!response.ok) {
      throw new Error(`OpenLigaDB error: ${response.status}`);
    }

    const matches = await response.json();

    const filteredMatches = matches.filter((match) => {
      const matchDate = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Casablanca",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date(match.matchDateTimeUTC || match.matchDateTime));

      return matchDate === date;
    });

    const data = filteredMatches.map((match) => {
      const result = [...(match.matchResults || [])]
        .sort((a, b) => b.resultOrderID - a.resultOrderID)[0];

      const kickoff = new Date(
        match.matchDateTimeUTC || match.matchDateTime
      );

      let status = "NS";

      if (match.matchIsFinished) {
        status = "FT";
      } else if (kickoff <= new Date()) {
        status = "LIVE";
      }

      return {
        fixture: {
          id: match.matchID,
          date: match.matchDateTimeUTC || match.matchDateTime,
          status: { short: status },
        },
        league: {
          id: match.leagueId,
          name: match.leagueName,
          country: "Germany",
          logo: "",
        },
        teams: {
          home: {
            name: match.team1?.teamName || "Home",
            logo: match.team1?.teamIconUrl || "",
          },
          away: {
            name: match.team2?.teamName || "Away",
            logo: match.team2?.teamIconUrl || "",
          },
        },
        goals: {
          home: result?.pointsTeam1 ?? null,
          away: result?.pointsTeam2 ?? null,
        },
      };
    });

    res.json({ data });
  } catch (error) {
    console.error("Backend Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`OpenLigaDB server running on port ${PORT}`);
});