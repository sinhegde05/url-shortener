const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "urlshortener",
  password: "Edgeh2005",
  port: 5432,
});

module.exports = pool;
