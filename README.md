# WebScraper — Modern Web Scraping Project

A clean, impressive, Docker-free web scraping stack with a beautiful frontend, powerful Node.js backend, and n8n automation ready to plug in.

## Live Preview

- **Frontend:** Open `frontend/index.html` in your browser
- **Backend:** Runs on `http://localhost:3001`
- **n8n:** Runs on `http://localhost:5678`

---

## Project Structure

```
scraper-demo/
├── backend/
│   ├── package.json
│   └── server.js          # Express + Cheerio scraping API
├── frontend/
│   └── index.html         # Modern glassmorphism UI
├── n8n/
│   ├── workflow.json      # Importable n8n automation
│   └── setup.md           # n8n setup instructions
└── README.md
```

---

## Phase 1: Get It Running Locally (No Docker)

### Step 1: Install Node.js

If you don't have Node.js installed:

1. Go to https://nodejs.org/
2. Download the **LTS** version
3. Install it
4. Verify in PowerShell:
   ```powershell
   node --version
   npm --version
   ```

---

### Step 2: Install Backend Dependencies

```powershell
cd C:\Users\kesha\scraper-demo\backend
npm install
```

This installs Express, Axios, Cheerio, and CORS.

---

### Step 3: Start the Backend

```powershell
cd C:\Users\kesha\scraper-demo\backend
npm start
```

You should see:
```
Scraper backend running on http://localhost:3001
```

**Leave this terminal open.**

---

### Step 4: Test the Backend

Open a **new** PowerShell window and run:

```powershell
Invoke-WebRequest -Uri http://localhost:3001/scrape -Method POST -Headers @{"Content-Type" = "application/json"} -Body '{"url":"https://example.com"}' -UseBasicParsing -Select 'Content'
```

You should get JSON back with the page title, links, images, and text preview.

---

### Step 5: Open the Frontend

Open `C:\Users\kesha\scraper-demo\frontend\index.html` in your browser (double-click the file).

1. Type a URL like `https://example.com`
2. Click **Scrape**
3. You'll see: title, text preview, links, images, and headings

---

## Phase 2: Add n8n Automation

n8n lets you turn this into a full automation pipeline — save results to Google Sheets, send emails, post to Slack, schedule scrapes, and more.

### Step 1: Install n8n

Open a new PowerShell window:

```powershell
npx n8n
```

Wait until you see:
```
n8n is now running on http://localhost:5678
```

Open **http://localhost:5678** in your browser and create an account if prompted.

---

### Step 2: Import the Workflow

1. In n8n, click **Workflows** → **+ Create workflow** → **Import from JSON**
2. Open `n8n/workflow.json`, copy all the text, paste it in, click **Import**
3. You'll see 4 nodes: Webhook → Call Scraper Backend → Format Results → Respond to Webhook

---

### Step 3: Configure the Backend URL

1. Click the **Call Scraper Backend** node (HTTP Request)
2. Make sure the URL is:
   ```
   http://localhost:3001/scrape
   ```
3. Click outside the node to save

---

### Step 4: Activate the Workflow

Click the **Active toggle** in the top-right corner (turn it ON).

---

### Step 5: Get the Webhook URL

1. Click the **Webhook** node
2. Copy the URL shown (example: `http://localhost:5678/webhook-test/scrape`)

---

### Step 6: (Optional) Route Frontend Through n8n

By default, the frontend calls the backend directly. To route through n8n:

1. Open `frontend/index.html`
2. Find:
   ```javascript
   const API_BASE = 'http://localhost:3001';
   ```
3. Change to your n8n webhook URL:
   ```javascript
   const API_BASE = 'http://localhost:5678/webhook-test/scrape';
   ```
4. Save and refresh the frontend page

---

## Phase 3: Show Someone (Shareable Demo)

To let someone else use it from another device or network:

### Option A: Same Wi-Fi Network

1. Find your computer's local IP:
   ```powershell
   ipconfig
   ```
   Look for **IPv4 Address** (example: `192.168.1.42`)

2. Update CORS in `backend/server.js` — change the `allowedOrigins` default from `['*']` to include your IP, or keep `['*']` for testing.

3. Tell the other person to open:
   - `http://192.168.1.42:3001/health` (backend test)
   - Or serve the frontend on your IP using a simple server:
     ```powershell
     npx serve -l 8080 -s frontend
     ```
     Then they open `http://192.168.1.42:8080`

### Option B: ngrok (Remote — Works From Anywhere)

1. Download ngrok from https://ngrok.com and sign up
2. Get your authtoken:
   ```powershell
   ngrok config add-authtoken YOUR_TOKEN
   ```
3. Expose the backend:
   ```powershell
   ngrok http 3001
   ```
4. ngrok gives you a public URL like `https://abc123.ngrok-free.app`
5. Send that URL to anyone — they can test your scraping API from any device

---

## Files You May Want to Edit

| File | Purpose |
|------|---------|
| `backend/server.js` | Scraping logic — add more fields, change selectors |
| `backend/package.json` | Add/remove npm packages |
| `frontend/index.html` | UI design, change `API_BASE` to route through n8n |
| `n8n/workflow.json` | Import into n8n for automation |
| `n8n/setup.md` | n8n setup reference |

---

## Tech Stack

- **Backend:** Node.js + Express + Axios + Cheerio
- **Frontend:** Vanilla HTML/CSS/JS (glassmorphism design)
- **Automation:** n8n
- **No Docker required**

---

## Limits

- Scrapes **static HTML** (Cheerio). JavaScript-heavy sites (React/Vue SPAs) won't render fully.
- Respect `robots.txt` and site terms of service.
- Text preview capped at ~3,000 characters; links/images capped at 50 each.

---

## Quick Commands

```powershell
# Start backend
cd backend && npm start

# Start n8n
npx n8n

# Test backend
Invoke-WebRequest -Uri http://localhost:3001/scrape -Method POST -Headers @{"Content-Type" = "application/json"} -Body '{"url":"https://example.com"}' -UseBasicParsing -Select 'Content'
```
