const Chapter = require('../models/Chapter');

async function listChapters(req, res, next) {
  try {
    const { q } = req.query;
    const filter = q ? { $text: { $search: q } } : {};
    const chapters = await Chapter.find(filter).sort({ chapterNumber: 1 }).lean();
    res.json(chapters);
  } catch (error) {
    next(error);
  }
}

async function getChapter(req, res, next) {
  try {
    const chapter = await Chapter.findById(req.params.id).lean();
    if (!chapter) return res.status(404).json({ message: 'Chapter not found' });
    res.json(chapter);
  } catch (error) {
    next(error);
  }
}

module.exports = { listChapters, getChapter };
