const router = require('express').Router();
const { aiTip } = require('../controllers/tipController');
const { protect } = require('../middleware/authMiddleware');

router.get('/ai', protect, aiTip);

module.exports = router;
