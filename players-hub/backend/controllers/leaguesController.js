const demoLeagues = [
  { id: 39, name: 'Premier League', country: 'England', logo: 'https://media.api-sports.io/football/leagues/39.png', season: 2026 },
  { id: 140, name: 'La Liga', country: 'Spain', logo: 'https://media.api-sports.io/football/leagues/140.png', season: 2026 },
  { id: 78, name: 'Bundesliga', country: 'Germany', logo: 'https://media.api-sports.io/football/leagues/78.png', season: 2026 },
  { id: 135, name: 'Serie A', country: 'Italy', logo: 'https://media.api-sports.io/football/leagues/135.png', season: 2026 },
  { id: 61, name: 'Ligue 1', country: 'France', logo: 'https://media.api-sports.io/football/leagues/61.png', season: 2026 },
  { id: 2, name: 'UEFA Champions League', country: 'World', logo: 'https://media.api-sports.io/football/leagues/2.png', season: 2026 }
];

const demoStandings = [
  { rank: 1, team: { name: 'Manchester City', logo: 'https://media.api-sports.io/football/teams/50.png' }, played: 10, win: 8, draw: 1, lose: 1, goalsDiff: 18, points: 25 },
  { rank: 2, team: { name: 'Arsenal', logo: 'https://media.api-sports.io/football/teams/42.png' }, played: 10, win: 7, draw: 2, lose: 1, goalsDiff: 15, points: 23 },
  { rank: 3, team: { name: 'Liverpool', logo: 'https://media.api-sports.io/football/teams/40.png' }, played: 10, win: 7, draw: 1, lose: 2, goalsDiff: 12, points: 22 },
  { rank: 4, team: { name: 'Chelsea', logo: 'https://media.api-sports.io/football/teams/49.png' }, played: 10, win: 6, draw: 2, lose: 2, goalsDiff: 10, points: 20 },
  { rank: 5, team: { name: 'Tottenham', logo: 'https://media.api-sports.io/football/teams/47.png' }, played: 10, win: 5, draw: 3, lose: 2, goalsDiff: 8, points: 18 }
];

exports.getLeagues = async (req, res) => {
  res.json({ demoMode: true, leagues: demoLeagues });
};

exports.getLeagueDetails = async (req, res) => {
  const { id } = req.params;
  const league = demoLeagues.find(l => l.id == id) || demoLeagues[0];
  res.json({ demoMode: true, league, standings: demoStandings });
};