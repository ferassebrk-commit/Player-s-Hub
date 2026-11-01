const footballService = require('../services/footballService');

const footballController = {
  async getMatches(req, res) {
    try {
      const matches = await footballService.getLiveOrTodayMatches();
      res.json({ success: true, data: matches });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Impossible de récupérer les matchs' });
    }
  },

  async getTopScorers(req, res) {
    try {
      const leagueId = req.query.league || 39;
      const scorers = await footballService.getTopScorers(leagueId);
      res.json({ success: true, data: scorers });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Impossible de récupérer les buteurs' });
    }
  },

  async getStandings(req, res) {
    try {
      const leagueId = req.params.leagueId || 39;
      const standings = await footballService.getStandings(leagueId);
      res.json({ success: true, data: standings });
    } catch (error) {
      res.status(500).json({ success: false, message: 'Impossible de récupérer le classement' });
    }
  }
};

module.exports = footballController;