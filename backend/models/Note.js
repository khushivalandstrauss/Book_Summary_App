const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    chapter: { type: mongoose.Schema.Types.ObjectId, ref: 'Chapter', required: true },
    body: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

noteSchema.index({ user: 1, chapter: 1 }, { unique: true });

module.exports = mongoose.model('Note', noteSchema);
