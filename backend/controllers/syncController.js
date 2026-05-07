const Bookmark = require('../models/Bookmark');
const Chapter = require('../models/Chapter');
const Note = require('../models/Note');
const Progress = require('../models/Progress');

async function syncOfflineChanges(req, res, next) {
  try {
    const chapters = await Chapter.find().select('_id chapterNumber').lean();
    const chapterByClientId = new Map(chapters.map(ch => [`ch-${ch.chapterNumber}`, ch._id.toString()]));

    for (const bookmark of req.body.bookmarks || []) {
      const chapterId = chapterByClientId.get(bookmark.chapterId) || bookmark.chapterId;
      await Bookmark.updateOne({ user: req.user._id, chapter: chapterId }, { user: req.user._id, chapter: chapterId }, { upsert: true });
    }

    for (const note of req.body.notes || []) {
      const chapterId = chapterByClientId.get(note.chapterId) || note.chapterId;
      if (note.body?.trim()) {
        await Note.updateOne({ user: req.user._id, chapter: chapterId }, { body: note.body.trim() }, { upsert: true });
      }
    }

    for (const [clientChapterId, item] of Object.entries(req.body.progress || {})) {
      const chapterId = chapterByClientId.get(clientChapterId) || clientChapterId;
      await Progress.updateOne(
        { user: req.user._id, chapter: chapterId },
        { percent: item.percent, completed: item.completed },
        { upsert: true }
      );
    }

    res.json({ ok: true, syncedAt: new Date().toISOString() });
  } catch (error) {
    next(error);
  }
}

module.exports = { syncOfflineChanges };
