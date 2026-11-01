const demoTeams = [
  { id: 1, name: 'Real Madrid', country: 'Spain', founded: 1902, logo: 'https://media.api-sports.io/football/teams/541.png', venue: 'Santiago Bernabéu', league: 'La Liga' },
  { id: 2, name: 'Manchester City', country: 'England', founded: 1880, logo: 'https://media.api-sports.io/football/teams/50.png', venue: 'Etihad Stadium', league: 'Premier League' },
  { id: 3, name: 'Barcelona', country: 'Spain', founded: 1899, logo: 'https://media.api-sports.io/football/teams/529.png', venue: 'Spotify Camp Nou', league: 'La Liga' },
  { id: 4, name: 'Bayern Munich', country: 'Germany', founded: 1900, logo: 'https://media.api-sports.io/football/teams/157.png', venue: 'Allianz Arena', league: 'Bundesliga' },
  { id: 5, name: 'Liverpool', country: 'England', founded: 1892, logo: 'https://media.api-sports.io/football/teams/40.png', venue: 'Anfield', league: 'Premier League' }
];

exports.getTeams = async (req, res) => {
  res.json({ demoMode: true, teams: demoTeams });
};

exports.getTeamDetails = async (req, res) => {
  const { id } = req.params;
  const team = demoTeams.find(t => t.id == id) || demoTeams[0];
  res.json({ demoMode: true, team });
};