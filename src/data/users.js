/**
 * DATA LAYER — in-memory array (NO DATABASE)
 * ------------------------------------------
 * users = our "table". Each item is one user.
 * Passwords are stored as HASHES (never plain text).
 *
 * reset() exists so tests can start with a clean list.
 */

let users = [];
let nextId = 1;

function findByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
}

function findById(id) {
  return users.find((u) => u.id === id) || null;
}

function create({ name, email, passwordHash }) {
  const user = {
    id: nextId++,
    name,
    email: email.toLowerCase(),
    passwordHash, // bcrypt hash, NOT the real password
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  return user;
}

function getAll() {
  return users;
}

function reset(seed = []) {
  users = seed.map((u, i) => ({
    id: u.id ?? i + 1,
    name: u.name,
    email: u.email.toLowerCase(),
    passwordHash: u.passwordHash,
    createdAt: u.createdAt || new Date().toISOString(),
  }));
  nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
}

module.exports = {
  findByEmail,
  findById,
  create,
  getAll,
  reset,
};
