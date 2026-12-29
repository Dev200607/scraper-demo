# n8n Setup Instructions

## How to import the workflow

1. Install and run n8n (see README.md for instructions)
2. Open n8n at **http://localhost:5678**
3. Click **Workflows** → **+ Create workflow** → **Import from JSON**
4. Paste the entire contents of `n8n/workflow.json`
5. Click **Import**

## Configure the backend URL inside n8n

After importing, click the **Call Scraper Backend** node (HTTP Request).

In the **URL** field, make sure it says:
```
http://localhost:3001/scrape
```

This tells n8n to send the scrape request to your local backend.

## Activate the workflow

Click the **Active toggle** in the top-right corner of the workflow editor.

## Get the webhook URL

Click the **Webhook** node. Copy the webhook URL shown — it looks like:
```
http://localhost:5678/webhook-test/scrape
```

If you want the frontend to route through n8n instead of calling the backend directly, update `API_BASE` in `frontend/index.html`:
```javascript
const API_BASE = 'http://localhost:5678/webhook-test/scrape';
```

## What the workflow does

| Node | Purpose |
|------|---------|
| **Webhook** | Receives incoming requests at a unique URL |
| **Call Scraper Backend** | Sends the URL to your Express backend, which fetches and parses the page |
| **Format Results** | Extracts title, link count, image count, and text preview |
| **Respond to Webhook** | Sends an HTML response back to the caller |
