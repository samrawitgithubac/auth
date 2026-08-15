/**
 * APP — Express setup (exported for tests; listening is in server.js)
 */

const express = require("express");
const authRoutes = require("./routes/auth.routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", auth: "jwt" });
});

// All auth endpoints live under /api/auth
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
