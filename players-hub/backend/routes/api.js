const express = require('express');
const router = express.Router();
const footballController = require('../controllers/footballController');

router.get('/matches', footballController.getMatches);
router.get('/players', footballController.getTopScorers);
router.get('/leagues/:leagueId/standings', footballController.getStandings);

module.exports = router;