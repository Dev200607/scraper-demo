const axios = require('axios');
const cheerio = require('cheerio');

module.exports = async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url } = req.body || {};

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

    return res.status(200).json({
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
    return res.status(500).json({
      error: 'Failed to scrape page',
      detail: err.message,
      status: 'error',
    });
  }
};
