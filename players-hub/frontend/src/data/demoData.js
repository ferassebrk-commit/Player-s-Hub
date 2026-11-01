export const DEMO_PLAYERS = [
  {
    id: 1,
    name: "Kylian Mbappé",
    fullName: "Kylian Mbappé Lottin",
    club: "Real Madrid",
    clubLogo: "https://media.api-sports.io/football/teams/541.png",
    position: "Attacker",
    nationality: "France",
    flag: "https://media.api-sports.io/flags/fr.svg",
    photo: "https://media.api-sports.io/football/players/278.png",
    age: 25,
    height: "178 cm",
    jerseyNumber: 9,
    marketValue: "€180M",
    goals: 28,
    assists: 10,
    appearances: 32,
    minutes: 2750,
    yellowCards: 3,
    redCards: 0,
    shots: 112,
    shotsOnTarget: 58,
    passingAccuracy: "84%",
    rating: 8.35,
    radarStats: [
      { subject: "Pace", A: 97, fullMark: 100 },
      { subject: "Shooting", A: 92, fullMark: 100 },
      { subject: "Passing", A: 80, fullMark: 100 },
      { subject: "Dribbling", A: 93, fullMark: 100 },
      { subject: "Defending", A: 38, fullMark: 100 },
      { subject: "Physicality", A: 78, fullMark: 100 }
    ],
    valueEvolution: [
      { year: "2021", value: 160 },
      { year: "2022", value: 160 },
      { year: "2023", value: 180 },
      { year: "2024", value: 180 },
      { year: "2025", value: 180 }
    ]
  },
  {
    id: 2,
    name: "Erling Haaland",
    fullName: "Erling Braut Haaland",
    club: "Manchester City",
    clubLogo: "https://media.api-sports.io/football/teams/50.png",
    position: "Attacker",
    nationality: "Norway",
    flag: "https://media.api-sports.io/flags/no.svg",
    photo: "https://media.api-sports.io/football/players/1100.png",
    age: 24,
    height: "194 cm",
    jerseyNumber: 9,
    marketValue: "€180M",
    goals: 31,
    assists: 6,
    appearances: 33,
    minutes: 2890,
    yellowCards: 2,
    redCards: 0,
    shots: 124,
    shotsOnTarget: 68,
    passingAccuracy: "76%",
    rating: 8.28,
    radarStats: [
      { subject: "Pace", A: 89, fullMark: 100 },
      { subject: "Shooting", A: 96, fullMark: 100 },
      { subject: "Passing", A: 68, fullMark: 100 },
      { subject: "Dribbling", A: 79, fullMark: 100 },
      { subject: "Defending", A: 42, fullMark: 100 },
      { subject: "Physicality", A: 88, fullMark: 100 }
    ],
    valueEvolution: [
      { year: "2021", value: 130 },
      { year: "2022", value: 150 },
      { year: "2023", value: 180 },
      { year: "2024", value: 180 },
      { year: "2025", value: 180 }
    ]
  },
  {
    id: 3,
    name: "Lamine Yamal",
    fullName: "Lamine Yamal Nasraoui Ebana",
    club: "FC Barcelona",
    clubLogo: "https://media.api-sports.io/football/teams/529.png",
    position: "Attacker",
    nationality: "Spain",
    flag: "https://media.api-sports.io/flags/es.svg",
    photo: "https://media.api-sports.io/football/players/382845.png",
    age: 17,
    height: "180 cm",
    jerseyNumber: 19,
    marketValue: "€150M",
    goals: 12,
    assists: 16,
    appearances: 35,
    minutes: 2600,
    yellowCards: 2,
    redCards: 0,
    shots: 78,
    shotsOnTarget: 38,
    passingAccuracy: "86%",
    rating: 8.15,
    radarStats: [
      { subject: "Pace", A: 91, fullMark: 100 },
      { subject: "Shooting", A: 81, fullMark: 100 },
      { subject: "Passing", A: 88, fullMark: 100 },
      { subject: "Dribbling", A: 95, fullMark: 100 },
      { subject: "Defending", A: 45, fullMark: 100 },
      { subject: "Physicality", A: 65, fullMark: 100 }
    ],
    valueEvolution: [
      { year: "2023", value: 25 },
      { year: "2024", value: 90 },
      { year: "2025", value: 150 }
    ]
  }
];

export const DEMO_MATCHES = [
  {
    id: 101,
    status: "LIVE",
    time: "68'",
    competition: "UEFA Champions League",
    competitionLogo: "https://media.api-sports.io/football/leagues/2.png",
    homeTeam: { name: "Real Madrid", logo: "https://media.api-sports.io/football/teams/541.png", score: 2 },
    awayTeam: { name: "Manchester City", logo: "https://media.api-sports.io/football/teams/50.png", score: 1 },
    venue: "Santiago Bernabéu",
    stats: { possession: [54, 46], shots: [14, 9], shotsOnTarget: [6, 4], corners: [5, 4], fouls: [8, 11] }
  },
  {
    id: 102,
    status: "FINISHED",
    time: "FT",
    competition: "Premier League",
    competitionLogo: "https://media.api-sports.io/football/leagues/39.png",
    homeTeam: { name: "Arsenal", logo: "https://media.api-sports.io/football/teams/42.png", score: 3 },
    awayTeam: { name: "Liverpool", logo: "https://media.api-sports.io/football/teams/40.png", score: 1 },
    venue: "Emirates Stadium",
    stats: { possession: [48, 52], shots: [12, 10], shotsOnTarget: [5, 3], corners: [6, 3], fouls: [10, 9] }
  }
];

export const DEMO_STANDINGS = [
  { rank: 1, team: "Real Madrid", logo: "https://media.api-sports.io/football/teams/541.png", played: 28, win: 22, draw: 4, lose: 2, gd: "+42", points: 70 },
  { rank: 2, team: "FC Barcelona", logo: "https://media.api-sports.io/football/teams/529.png", played: 28, win: 21, draw: 3, lose: 4, gd: "+38", points: 66 },
  { rank: 3, team: "Atlético Madrid", logo: "https://media.api-sports.io/football/teams/530.png", played: 28, win: 17, draw: 6, lose: 5, gd: "+22", points: 57 }
];

export const DEMO_NEWS = [
  { id: 1, title: "Mbappé scores stunning hat-trick as Real Madrid extend lead", source: "Global Football Digest", time: "2h ago", image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80" },
  { id: 2, title: "Lamine Yamal reaches historic 20-assist milestone for Barcelona", source: "Catalan Sport Daily", time: "5h ago", image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=600&q=80" }
];