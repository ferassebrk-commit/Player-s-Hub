const { api, isApiConfigured } = require('./footballApi');

const CURRENT_SEASON = 2024;

const footballService = {
  async request(endpoint, params = {}) {
    if (!isApiConfigured()) {
      throw new Error('API-Football key is not configured.');
    }

    const response = await api.get(endpoint, { params });
    const result = response.data;

    if (result.errors && Object.keys(result.errors).length > 0) {
      throw new Error(JSON.stringify(result.errors));
    }

    return result.response;
  },

  async getLiveOrTodayMatches() {
    const today = new Date().toISOString().split('T')[0];

    return this.request('/fixtures', {
      date: today
    });
  },

  async getTopScorers(leagueId = 39) {
    return this.request('/players/topscorers', {
      league: leagueId,
      season: CURRENT_SEASON
    });
  },

  async getStandings(leagueId = 39) {
    return this.request('/standings', {
      league: leagueId,
      season: CURRENT_SEASON
    });
  }
};

module.exports = footballService;