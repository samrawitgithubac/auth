/**
 * CONFIG
 * -------
 * jwtSecret  = private key used to SIGN and VERIFY tokens.
 *             In real apps this comes from environment variables (.env), never hardcode in production.
 * jwtExpiresIn = how long a token stays valid (e.g. "1h", "7d").
 * bcryptRounds = how many times bcrypt "mixes" the password (higher = safer but slower).
 */
module.exports = {
  port: process.env.PORT || 4000,
  jwtSecret: process.env.JWT_SECRET || "teaching-secret-change-me",
  jwtExpiresIn: "1h",
  bcryptRounds: 10,
};
