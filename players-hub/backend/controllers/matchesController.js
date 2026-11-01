const { api, isApiConfigured } = require('../services/footballApi');

// In-memory demo data fallback
const demoMatches = [
  { id: 1, homeTeam: { name: 'Real Madrid', logo: 'https://media.api-sports.io/football/teams/541.png' }, awayTeam: { name: 'Barcelona', logo: 'https://media.api-sports.io/football/teams/529.png' }, goals: { home: 2, away: 1 }, status: { short: 'FT', long: 'Match Finished' }, league: { name: 'La Liga', logo: 'https://media.api-sports.io/football/leagues/140.png' }, date: '2026-11-01T20:00:00Z' },
  { id: 2, homeTeam: { name: 'Arsenal', logo: 'https://media.api-sports.io/football/teams/42.png' }, awayTeam: { name: 'Manchester City', logo: 'https://media.api-sports.io/football/teams/50.png' }, goals: { home: 1, away: 1 }, status: { short: '1H', long: 'First Half' }, league: { name: 'Premier League', logo: 'https://media.api-sports.io/football/leagues/39.png' }, date: '2026-11-01T17:30:00Z' },
  { id: 3, homeTeam: { name: 'Bayern Munich', logo: 'https://media.api-sports.io/football/teams/157.png' }, awayTeam: { name: 'Borussia Dortmund', logo: 'https://media.api-sports.io/football/teams/165.png' }, goals: { home: 3, away: 0 }, status: { short: 'NS', long: 'Not Started' }, league: { name: 'Bundesliga', logo: 'https://media.api-sports.io/football/leagues/78.png' }, date: '2026-11-01T21:30:00Z' },
  { id: 4, homeTeam: { name: 'Inter Milan', logo: 'https://media.api-sports.io/football/teams/505.png' }, awayTeam: { name: 'AC Milan', logo: 'https://media.api-sports.io/football/teams/489.png' }, goals: { home: 0, away: 0 }, status: { short: 'NS', long: 'Not Started' }, league: { name: 'Serie A', logo: 'https://media.api-sports.io/football/leagues/135.png' }, date: '2026-11-01T22:00:00Z' },
  { id: 5, homeTeam: { name: 'Paris Saint Germain', logo: 'https://media.api-sports.io/football/teams/85.png' }, awayTeam: { name: 'Marseille', logo: 'https://media.api-sports.io/football/teams/81.png' }, goals: { home: 4, away: 2 }, status: { short: 'FT', long: 'Match Finished' }, league: { name: 'Ligue 1', logo: 'https://media.api-sports.io/football/leagues/61.png' }, date: '2026-10-31T20:00:00Z' }
];

exports.getMatches = async (req, res) => {
  try {
    if (!isApiConfigured()) {
      return res.json({ demoMode: true, matches: demoMatches });
    }
    const { date, status } = req.query;
    const response = await api.get('/fixtures', { params: { date: date || '2026-11-01', status } });
    res.json({ demoMode: false, matches: response.data.response });
  } catch (error) {
    res.json({ demoMode: true, matches: demoMatches, error: error.message });
  }
};

exports.getMatchDetails = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isApiConfigured()) {
      const match = demoMatches.find(m => m.id == id) || demoMatches[0];
      return res.json({
        demoMode: true,
        match: {
          ...match,
          venue: { name: 'Santiago Bernabéu', city: 'Madrid' },
          statistics: [
            { type: 'Ball Possession', home: '58%', away: '42%' },
            { type: 'Total Shots', home: '16', away: '11' },
            { type: 'Shots on Goal', home: '7', away: '4' },
            { type: 'Corner Kicks', home: '6', away: '3' },
            { type: 'Fouls', home: '10', away: '14' },
            { type: 'Yellow Cards', home: '2', away: '3' }
          ],
          events: [
            { time: { elapsed: 24 }, team: match.homeTeam, player: { name: 'Kylian Mbappé' }, type: 'Goal' },
            { time: { elapsed: 52 }, team: match.awayTeam, player: { name: 'Robert Lewandowski' }, type: 'Goal' },
            { time: { elapsed: 78 }, team: match.homeTeam, player: { name: 'Jude Bellingham' }, type: 'Goal' }
          ]
        }
      });
    }
    const response = await api.get('/fixtures', { params: { id } });
    res.json({ demoMode: false, match: response.data.response[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};