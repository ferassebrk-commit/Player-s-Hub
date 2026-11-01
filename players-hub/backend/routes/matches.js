// backend/routes/matches.js
const router = require('express').Router();
const { getMatches, getMatchDetails } = require('../controllers/matchesController');
router.get('/', getMatches);
router.get('/:id', getMatchDetails);
module.exports = router;

