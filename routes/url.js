const express = require("express");
const router = express.Router();
const pool = require("../db");
const generateCode = require("../utils/generateCode");

router.post("/shorten", async (req, res) => {
  const { longUrl, expiresInDays } = req.body;
  if (!longUrl) return res.status(400).json({ error: "longUrl is required" });

  const expiresAt = expiresInDays
    ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
    : null;

  const result = await pool.query(
    "INSERT INTO urls (code, long_url, expires_at) VALUES ($1, $2, $3) RETURNING id",
    ["temp", longUrl, expiresAt],
  );
  const id = result.rows[0].id;
  const code = generateCode(id);

  await pool.query("UPDATE urls SET code = $1 WHERE id = $2", [code, id]);

  res.json({ shortUrl: `http://localhost:3000/${code}` });
});

router.get("/:code", async (req, res) => {
  const { code } = req.params;
  const result = await pool.query("SELECT * FROM urls WHERE code = $1", [code]);

  if (result.rows.length === 0)
    return res.status(404).json({ error: "URL not found" });

  const url = result.rows[0];

  if (url.expires_at && new Date() > new Date(url.expires_at)) {
    return res.status(410).json({ error: "URL has expired" });
  }

  await pool.query("UPDATE urls SET clicks = clicks + 1 WHERE code = $1", [
    code,
  ]);

  res.redirect(302, url.long_url);
});

module.exports = router;
