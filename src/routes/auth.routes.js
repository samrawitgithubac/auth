/**
 * AUTH ROUTES
 *
 * PUBLIC (no token needed):
 *   POST /api/auth/register
 *   POST /api/auth/login
 *
 * PROTECTED (token required):
 *   GET  /api/auth/me
 */

const express = require("express");
const authController = require("../controllers/authController");
const { validateRegister, validateLogin } = require("../middleware/validateAuth");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.post("/register", validateRegister, authController.register);
router.post("/login", validateLogin, authController.login);
router.get("/me", requireAuth, authController.me);

module.exports = router;
