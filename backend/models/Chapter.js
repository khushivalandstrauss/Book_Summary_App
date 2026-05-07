const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema(
  {
    chapterNumber: { type: Number, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    icon: { type: String, default: 'book-outline' },
    minutes: { type: Number, default: 8 },
    accent: { type: String, default: '#fff1c2' },
    summary: { type: String, required: true },
    financialLessons: [{ type: String }],
    examples: [{ type: String }],
    audioSummary: { type: String, required: true },
    keyTakeaways: [{ type: String }],
    audioUrl: { type: String, default: '' },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

chapterSchema.index({ title: 'text', subtitle: 'text', summary: 'text', tags: 'text' });

module.exports = mongoose.model('Chapter', chapterSchema);
