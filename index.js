const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const urlRoutes = require("./routes/url");

const app = express();
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Too many requests, slow down" },
});

app.use("/shorten", limiter);
app.use("/", urlRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
