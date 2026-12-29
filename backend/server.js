const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(s => s.trim())
  : ['*'];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json({ limit: '2mb' }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * POST /scrape
 * Body: { url: "https://example.com" }
 */
app.post('/scrape', async (req, res) => {
  const { url } = req.body;

  if (!url || typeof url !== 'string' || !url.startsWith('http')) {
    return res.status(400).json({ error: 'A valid url is required' });
  }

  try {
    const { data: html } = await axios.get(url, {
      timeout: 15000,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      },
    });

    const $ = cheerio.load(html);

    const title = $('title').text().trim() || 'No title';

    const metaDescription = $('meta[name="description"]').attr('content') || '';

    const links = $('a')
      .map((_, el) => {
        const href = $(el).attr('href');
        const text = $(el).text().trim();
        return href ? { text, href } : null;
      })
      .get()
      .filter(Boolean)
      .slice(0, 50);

    const images = $('img')
      .map((_, el) => {
        const src = $(el).attr('src');
        const alt = $(el).attr('alt') || '';
        return src ? { src, alt } : null;
      })
      .get()
      .filter(Boolean)
      .slice(0, 50);

    const headings = $('h1, h2, h3')
      .map((_, el) => {
        const tag = $(el).prop('tagName');
        const text = $(el).text().trim();
        return text ? { tag, text } : null;
      })
      .get()
      .filter(Boolean)
      .slice(0, 20);

    const text = $('body')
      .text()
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 3000);

    res.json({
      url,
      title,
      metaDescription,
      links,
      images,
      headings,
      textPreview: text,
      scrapedAt: new Date().toISOString(),
      status: 'success',
    });
  } catch (err) {
    console.error('Scrape error:', err.message);
    res.status(500).json({
      error: 'Failed to scrape page',
      detail: err.message,
      status: 'error',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Scraper backend running on http://localhost:${PORT}`);
});
