const router = require('express').Router();
const { syncOfflineChanges } = require('../controllers/syncController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, syncOfflineChanges);

module.exports = router;
