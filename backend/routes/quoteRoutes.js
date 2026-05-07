const router = require('express').Router();
const { dailyQuote } = require('../controllers/quoteController');
const { protect } = require('../middleware/authMiddleware');

router.get('/daily', protect, dailyQuote);

module.exports = router;
