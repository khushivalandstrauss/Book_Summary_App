function resolveAudioUrl(fileName) {
  if (!fileName) return '';
  const baseUrl = process.env.PUBLIC_API_URL || `http://localhost:${process.env.PORT || 4000}`;
  return `${baseUrl}/uploads/audio/${fileName}`;
}

module.exports = { resolveAudioUrl };
