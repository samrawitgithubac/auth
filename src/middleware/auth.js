/**
 * AUTH MIDDLEWARE — protect routes
 * --------------------------------
 * Client must send:
 *   Authorization: Bearer <jwt-token>
 *
 * Flow:
 * 1. Read the header
 * 2. Extract the token after "Bearer "
 * 3. verifyToken() checks signature + expiry
 * 4. Attach decoded payload to req.user for controllers
 */

const { verifyToken } = require("../utils/jwt");
const { fail } = require("../utils/response");

function requireAuth(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return fail(
      res,
      "Missing or invalid Authorization header. Use: Bearer <token>",
      401
    );
  }

  const token = header.slice(7); // remove "Bearer "

  try {
    const decoded = verifyToken(token);
    // Controllers can now use req.user.userId and req.user.email
    req.user = decoded;
    next();
  } catch (err) {
    return fail(res, "Invalid or expired token", 401);
  }
}

module.exports = { requireAuth };
