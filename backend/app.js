const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
const chapterRoutes = require('./routes/chapterRoutes');
const syncRoutes = require('./routes/syncRoutes');
const quoteRoutes = require('./routes/quoteRoutes');
const tipRoutes = require('./routes/tipRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*' }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));
app.use('/uploads', express.static('backend/uploads'));

app.get('/health', (_req, res) => res.json({ ok: true, service: 'rich-dad-summary-api' }));
app.use('/api/auth', authRoutes);
app.use('/api/chapters', chapterRoutes);
app.use('/api/sync', syncRoutes);
app.use('/api/quotes', quoteRoutes);
app.use('/api/tips', tipRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
