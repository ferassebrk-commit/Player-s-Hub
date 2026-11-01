// backend/routes/teams.js
const router = require('express').Router();
const { getTeams, getTeamDetails } = require('../controllers/teamsController');
router.get('/', getTeams);
router.get('/:id', getTeamDetails);
module.exports = router;

