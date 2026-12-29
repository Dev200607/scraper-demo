# WebScraper — Modern Web Scraping Project

A clean, impressive, Docker-free web scraping stack with a beautiful frontend, powerful backend API, and n8n automation ready to plug in.

---

## 🚀 Live Demo

- **Frontend + Backend:** https://web-scraper-cyan.vercel.app
- **GitHub Repo:** https://github.com/Dev200607/scraper-demo

The frontend and backend are deployed on Vercel. Open the live URL, enter any public website URL, and click **Scrape** to extract title, headings, links, images, and text preview.

---

## ✅ Current Features

- **Web scraping API** — fetches any public URL and extracts structured data (title, meta description, headings, links, images, text preview)
- **Modern frontend UI** — glassmorphism design with real-time results display
- **Vercel serverless backend** — `POST /scrape` and `GET /health` endpoints running as Edge Functions
- **n8n workflow** — included as `n8n/workflow.json`, ready to import for automation
- **No Docker required** — runs on Node.js locally or Vercel in production

---

## 📁 Project Structure

```
scraper-demo/
├── api/
│   ├── scrape.js        # Vercel serverless function: POST /scrape
│   ├── health.js        # Vercel serverless function: GET /health
│   └── package.json     # API dependencies (axios, cheerio)
├── backend/
│   ├── package.json     # Local dev backend dependencies
│   └── server.js        # Local Express scraping API
├── frontend/
│   └── index.html       # Modern glassmorphism UI (calls Vercel API)
├── n8n/
│   ├── workflow.json    # Importable n8n automation (not yet connected to Google Sheets)
│   └── setup.md         # n8n setup instructions
├── vercel.json          # Vercel routing configuration
├── .gitignore           # Excludes node_modules, .env, *.log, .vercel
└── README.md
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vanilla HTML/CSS/JS (glassmorphism design) |
| Backend (Production) | Vercel Serverless Functions (Node.js) |
| Backend (Local Dev) | Node.js + Express + Axios + Cheerio |
| Automation | n8n (workflow included, not yet connected to Google Sheets) |
| Hosting | Vercel |

---

## ⏳ Pending Updates

The following items are planned but not yet implemented:

### 1. n8n → Google Sheets Integration
The n8n workflow (`n8n/workflow.json`) is included and ready to import, but it has **not yet been configured to save scraped results to Google Sheets**. Once connected, n8n can automatically:
- Save each scrape result as a new row in Google Sheets
- Send email or Slack notifications on scrape completion
- Run scrapes on a schedule (cron)

### 2. Local Backend → Supabase Migration
The local backend currently runs as a Node.js/Express app (`backend/server.js`) on `localhost:3001`. It is **planned to be transferred to Supabase** (Edge Functions) so the backend is fully serverless and not dependent on a local machine. This migration has not yet been done.

### 3. Scheduled Scraping (Cron)
The n8n workflow is included but **scheduled scraping via cron has not yet been set up**. Once configured, n8n can automatically trigger scrapes on a recurring schedule (e.g., every hour, daily, weekly) without manual intervention, and route the results to Google Sheets or other destinations.

---

## 🏃‍♂️ Local Development

If you want to run the project locally instead of using the live Vercel deployment:

### Step 1: Install Node.js
Download from https://nodejs.org/ (LTS version).

### Step 2: Install Backend Dependencies
```powershell
cd C:\Users\kesha\scraper-demo\backend
npm install
```

### Step 3: Start the Local Backend
```powershell
npm start
```
Backend runs at `http://localhost:3001`.

### Step 4: Open the Frontend
Open `C:\Users\kesha\scraper-demo\frontend\index.html` in your browser.  
**Note:** The frontend is currently configured to call the live Vercel backend (`https://web-scraper-cyan.vercel.app`). To use the local backend, change `API_BASE` in `frontend/index.html` to `http://localhost:3001`.

---

## 🔧 n8n Automation Setup (Optional)

1. Run `npx n8n` and open http://localhost:5678
2. Click **Workflows** → **+ Create workflow** → **Import from JSON**
3. Paste the contents of `n8n/workflow.json`
4. Configure the **Call Scraper Backend** node to point at your backend URL
5. Activate the workflow

> ⚠️ **Note:** The n8n workflow is included but has **not yet been connected to Google Sheets**. This is a planned enhancement.

---

## ⚠️ Limits

- Scrapes **static HTML** (Cheerio). JavaScript-heavy sites (React/Vue SPAs) won't render fully.
- Respect `robots.txt` and site terms of service. Don't scrape at high volume.
- Text preview capped at ~3,000 characters; links/images capped at 50 each.

---

## 📋 Quick Commands

```powershell
# Start local backend
cd backend && npm start

# Start n8n
npx n8n

# Test live API
Invoke-WebRequest -Uri "https://web-scraper-cyan.vercel.app/health" -UseBasicParsing -Select 'Content'

# Test live scrape
Invoke-WebRequest -Uri "https://web-scraper-cyan.vercel.app/scrape" -Method POST -Headers @{"Content-Type" = "application/json"} -Body '{"url":"https://example.com"}' -UseBasicParsing -Select 'Content'
```

---

## 📄 License

MIT
