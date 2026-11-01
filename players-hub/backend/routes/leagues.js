// backend/routes/leagues.js
const router = require('express').Router();
const { getLeagues, getLeagueDetails } = require('../controllers/leaguesController');
router.get('/', getLeagues);
router.get('/:id', getLeagueDetails);
module.exports = router;

