exports.getScorers = async (req, res) => {
  res.json({
    demoMode: true,
    scorers: [
      { rank: 1, player: { name: 'Erling Haaland', team: 'Manchester City', photo: 'https://media.api-sports.io/football/players/1100.png' }, goals: 14, assists: 2 },
      { rank: 2, player: { name: 'Kylian Mbappé', team: 'Real Madrid', photo: 'https://media.api-sports.io/football/players/278.png' }, goals: 13, assists: 4 },
      { rank: 3, player: { name: 'Mohamed Salah', team: 'Liverpool', photo: 'https://media.api-sports.io/football/players/306.png' }, goals: 10, assists: 6 },
      { rank: 4, player: { name: 'Harry Kane', team: 'Bayern Munich', photo: 'https://media.api-sports.io/football/players/157.png' }, goals: 11, assists: 3 }
    ]
  });
};

exports.getAssists = async (req, res) => {
  res.json({
    demoMode: true,
    assists: [
      { rank: 1, player: { name: 'Lamine Yamal', team: 'Barcelona', photo: 'https://media.api-sports.io/football/players/145878.png' }, assists: 9, goals: 6 },
      { rank: 2, player: { name: 'Kevin De Bruyne', team: 'Manchester City', photo: 'https://media.api-sports.io/football/players/647.png' }, assists: 8, goals: 3 },
      { rank: 3, player: { name: 'Bukayo Saka', team: 'Arsenal', photo: 'https://media.api-sports.io/football/players/1460.png' }, assists: 7, goals: 5 }
    ]
  });
};