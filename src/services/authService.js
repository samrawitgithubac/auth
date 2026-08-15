/**
 * AUTH SERVICE — business logic for register + login
 * --------------------------------------------------
 * bcryptjs:
 *   hash(password, rounds)     → slow one-way hash (safe to store)
 *   compare(password, hash)    → true if password matches the hash
 *
 * Why hash? If someone steals the users array, they still cannot read passwords.
 */

const bcrypt = require("bcryptjs");
const config = require("../config");
const usersData = require("../data/users");
const { signToken } = require("../utils/jwt");
const { publicUser } = require("../utils/response");

async function register({ name, email, password }) {
  const existing = usersData.findByEmail(email);
  if (existing) {
    const error = new Error("Email already registered");
    error.statusCode = 409; // Conflict
    throw error;
  }

  // Turn plain password into a hash before saving
  const passwordHash = await bcrypt.hash(password, config.bcryptRounds);
  const user = usersData.create({ name, email, passwordHash });
  const token = signToken(user);

  return { user: publicUser(user), token };
}

async function login({ email, password }) {
  const user = usersData.findByEmail(email);
  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401; // Unauthorized
    throw error;
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const token = signToken(user);
  return { user: publicUser(user), token };
}

function getProfile(userId) {
  const user = usersData.findById(userId);
  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }
  return publicUser(user);
}

module.exports = { register, login, getProfile };
