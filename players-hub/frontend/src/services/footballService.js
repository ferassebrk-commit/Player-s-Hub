const axios = require('axios');

const API_FOOTBALL_HOST = 'v3.football.api-sports.io';
const API_KEY = process.env.FOOTBALL_API_KEY || 'VOTRE_CLE_API_FOOTBALL';

const apiFootball = axios.create({
  baseURL: `https://${API_FOOTBALL_HOST}`,
  headers: {
    'x-rapidapi-key': API_KEY,
    'x-apisports-key': API_KEY
  }
});

const footballService = {
  // Récupérer les matchs du jour
  async getLiveOrTodayMatches() {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await apiFootball.get('/fixtures', {
        params: { date: today }
      });
      return response.data.response;
    } catch (error) {
      console.error('Erreur API-Football (Matches):', error.message);
      throw error;
    }
  },

  // Récupérer les meilleurs buteurs d'une ligue (ex: Premier League = 39, Saison = 2026)
  async getTopScorers(leagueId = 39, season = 2026) {
    try {
      const response = await apiFootball.get('/players/topscorers', {
        params: { league: leagueId, season: season }
      });
      return response.data.response;
    } catch (error) {
      console.error('Erreur API-Football (Top Scorers):', error.message);
      throw error;
    }
  },

  // Récupérer le classement (Standings) d'une ligue
  async getStandings(leagueId = 39, season = 2026) {
    try {
      const response = await apiFootball.get('/standings', {
        params: { league: leagueId, season: season }
      });
      return response.data.response;
    } catch (error) {
      console.error('Erreur API-Football (Standings):', error.message);
      throw error;
    }
  }
};

module.exports = footballService;