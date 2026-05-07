const router = require('express').Router();
const { getChapter, listChapters } = require('../controllers/chapterController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, listChapters);
router.get('/:id', protect, getChapter);

module.exports = router;
