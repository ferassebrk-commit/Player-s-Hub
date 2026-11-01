// backend/routes/players.js
const router = require('express').Router();
const { getPlayers, getPlayerProfile } = require('../controllers/playersController');
router.get('/', getPlayers);
router.get('/:id', getPlayerProfile);
module.exports = router;

