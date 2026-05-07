const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    chapter: { type: mongoose.Schema.Types.ObjectId, ref: 'Chapter', required: true }
  },
  { timestamps: true }
);

bookmarkSchema.index({ user: 1, chapter: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
