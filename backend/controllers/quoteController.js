const Quote = require('../models/Quote');

async function dailyQuote(_req, res, next) {
  try {
    const quotes = await Quote.find({ active: true }).lean();
    const day = Math.floor(Date.now() / 86400000);
    const quote = quotes[day % Math.max(quotes.length, 1)] || { text: "Don't work for money. Let money work for you.", author: 'Robert Kiyosaki' };
    res.json(quote);
  } catch (error) {
    next(error);
  }
}

module.exports = { dailyQuote };
