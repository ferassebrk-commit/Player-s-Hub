const { api, isApiConfigured } = require('../services/footballApi');

const demoPlayers = [
  { id: 1, name: 'Kylian Mbappé', age: 27, nationality: 'France', position: 'Forward', team: 'Real Madrid', photo: 'https://media.api-sports.io/football/players/278.png', marketValue: '€180M', statistics: { goals: 42, assists: 18, appearances: 45, minutes: 3950, yellowCards: 3, redCards: 0 } },
  { id: 2, name: 'Erling Haaland', age: 25, nationality: 'Norway', position: 'Forward', team: 'Manchester City', photo: 'https://media.api-sports.io/football/players/1100.png', marketValue: '€180M', statistics: { goals: 45, assists: 8, appearances: 42, minutes: 3720, yellowCards: 2, redCards: 0 } },
  { id: 3, name: 'Lamine Yamal', age: 18, nationality: 'Spain', position: 'Winger', team: 'Barcelona', photo: 'https://media.api-sports.io/football/players/145878.png', marketValue: '€150M', statistics: { goals: 18, assists: 22, appearances: 50, minutes: 4100, yellowCards: 4, redCards: 0 } },
  { id: 4, name: 'Mohamed Salah', age: 33, nationality: 'Egypt', position: 'Winger', team: 'Liverpool', photo: 'https://media.api-sports.io/football/players/306.png', marketValue: '€55M', statistics: { goals: 28, assists: 16, appearances: 44, minutes: 3850, yellowCards: 1, redCards: 0 } },
  { id: 5, name: 'Victor Osimhen', age: 26, nationality: 'Nigeria', position: 'Forward', team: 'Galatasaray', photo: 'https://media.api-sports.io/football/players/2552.png', marketValue: '€75M', statistics: { goals: 25, assists: 6, appearances: 38, minutes: 3200, yellowCards: 5, redCards: 1 } },
  { id: 6, name: 'Jude Bellingham', age: 22, nationality: 'England', position: 'Midfielder', team: 'Real Madrid', photo: 'https://media.api-sports.io/football/players/145778.png', marketValue: '€180M', statistics: { goals: 21, assists: 14, appearances: 46, minutes: 4050, yellowCards: 7, redCards: 0 } }
];

exports.getPlayers = async (req, res) => {
  try {
    const { search, position } = req.query;
    let results = demoPlayers;
    if (search) {
      results = results.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.team.toLowerCase().includes(search.toLowerCase()));
    }
    if (position && position !== 'All') {
      results = results.filter(p => p.position.toLowerCase() === position.toLowerCase());
    }
    res.json({ demoMode: true, players: results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPlayerProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const player = demoPlayers.find(p => p.id == id) || demoPlayers[0];
    res.json({
      demoMode: true,
      player: {
        ...player,
        height: '1.78 m',
        birth: { date: '1998-12-20', place: 'Bondy', country: 'France' },
        seasons: [
          { season: '2025/2026', goals: 42, assists: 18, appearances: 45 },
          { season: '2024/2025', goals: 44, assists: 12, appearances: 48 },
          { season: '2023/2024', goals: 40, assists: 10, appearances: 42 }
        ],
        marketValueHistory: [
          { year: '2023', value: '€160M' },
          { year: '2024', value: '€180M' },
          { year: '2025', value: '€180M' },
          { year: '2026', value: '€180M' }
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};