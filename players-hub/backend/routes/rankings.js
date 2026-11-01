// backend/routes/rankings.js
const router = require('express').Router();
const { getScorers, getAssists } = require('../controllers/rankingsController');
router.get('/scorers', getScorers);
router.get('/assists', getAssists);
module.exports = router;