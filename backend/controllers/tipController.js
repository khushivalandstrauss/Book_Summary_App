const tips = [
  'Build a habit of separating assets from liabilities before making big purchases.',
  'Review one expense today and ask whether it protects your future freedom.',
  'Your best financial edge is a sharper mind, not a louder market prediction.'
];

async function aiTip(req, res) {
  const completed = Number(req.query.completed || 0);
  const tip = tips[completed % tips.length];
  res.json({ tip, generatedAt: new Date().toISOString() });
}

module.exports = { aiTip };
