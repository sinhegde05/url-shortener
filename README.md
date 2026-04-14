# URL Shortener

A REST API to shorten URLs built with Node.js, Express, and PostgreSQL.

## Features

- Shorten long URLs using Base62 encoding
- Redirect via HTTP 302
- Click tracking per link
- Configurable link expiry
- Rate limiting on shorten endpoint

## Setup

1. Clone the repo
2. Run `npm install`
3. Create a PostgreSQL database called `urlshortener`
4. Update `db/index.js` with your credentials
5. Run `node index.js`

## Endpoints

### POST /shorten

Request:
\`\`\`json
{
"longUrl": "https://www.google.com",
"expiresInDays": 7
}
\`\`\`
Response:
\`\`\`json
{
"shortUrl": "http://localhost:3000/1"
}
\`\`\`

### GET /:code

Redirects to the original URL. Returns 410 if expired.
