/**
 * JWT HELPERS
 * -----------
 * jsonwebtoken library:
 *   jwt.sign(payload, secret, options)  → creates a token string
 *   jwt.verify(token, secret)           → checks signature + expiry, returns payload
 *
 * A JWT has 3 parts separated by dots: header.payload.signature
 * Example payload we put inside: { userId, email }
 */

const jwt = require("jsonwebtoken");
const config = require("../config");

function signToken(user) {
  // Only put safe, useful claims in the token — NEVER the password
  const payload = {
    userId: user.id,
    email: user.email,
  };

  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

function verifyToken(token) {
  // Throws if token is invalid or expired
  return jwt.verify(token, config.jwtSecret);
}

module.exports = { signToken, verifyToken };
