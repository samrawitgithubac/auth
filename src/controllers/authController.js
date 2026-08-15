/**
 * AUTH CONTROLLER — HTTP only
 * Controllers call the service, then send JSON.
 */

const authService = require("../services/authService");
const { success, fail } = require("../utils/response");

async function register(req, res, next) {
  try {
    const result = await authService.register(req.body);
    // 201 = resource created
    return success(res, result, 201);
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    return success(res, result);
  } catch (err) {
    next(err);
  }
}

async function me(req, res, next) {
  try {
    // req.user was set by requireAuth middleware from the JWT
    const profile = authService.getProfile(req.user.userId);
    return success(res, profile);
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login, me };
