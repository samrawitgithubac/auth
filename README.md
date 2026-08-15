# Auth — JWT Authentication Teaching Project

Node.js + Express JWT auth **without a database** (users live in an **array**).

---

## Quick start

```bash
cd auth
npm install
npm start
```

Server runs on **http://localhost:4000**

| Endpoint | Auth needed? | What it does |
|----------|--------------|--------------|
| `POST /api/auth/register` | No | Create account + get JWT |
| `POST /api/auth/login` | No | Login + get JWT |
| `GET /api/auth/me` | Yes (Bearer token) | Get current user profile |
| `GET /health` | No | Server health |

```bash
npm test
```

---

## What packages we use (and why)

| Package | Why |
|---------|-----|
| **express** | Web framework — routes, middleware, JSON body parsing |
| **jsonwebtoken** | Create (`sign`) and check (`verify`) JWT tokens |
| **bcryptjs** | Hash passwords before storing; compare on login |
| **jest** + **supertest** | Automated API tests (dev only) |

We do **not** use MongoDB/PostgreSQL — only a JavaScript **array** in `src/data/users.js`.

---

## Folder structure

```
auth/
├── src/
│   ├── server.js          ← starts listening on a port
│   ├── app.js             ← Express app (imported by tests)
│   ├── config/            ← port, JWT secret, expiry, bcrypt rounds
│   ├── data/users.js      ← in-memory users ARRAY (fake DB)
│   ├── routes/            ← URL → controller mapping
│   ├── controllers/       ← HTTP req/res only
│   ├── services/          ← register/login business logic
│   ├── middleware/        ← validation + requireAuth (JWT check)
│   └── utils/             ← jwt helpers + response helpers
└── tests/                 ← Jest + Supertest
```

**Request flow:**

```
Client
  → Route
    → Middleware (validate / requireAuth)
      → Controller
        → Service (bcrypt + jwt + array)
          → JSON response
```

---

## Core concepts explained

### 1. Authentication vs Authorization

- **Authentication** = “Who are you?” → register / login
- **Authorization** = “Are you allowed?” → `requireAuth` middleware checks the JWT before `/me`

### 2. Why we never store plain passwords

On register we do:

```js
passwordHash = bcrypt.hash(password, 10)
```

We save `passwordHash` in the array, **not** `"secret1"`.

On login:

```js
bcrypt.compare(password, user.passwordHash)  // true or false
```

Even if someone steals the array, they cannot reverse the hash to get the real password.

### 3. What is a JWT?

**JWT** = JSON Web Token. A signed string the server gives the client after login/register.

Shape: `header.payload.signature` (three parts separated by `.`)

Our payload contains only safe data:

```js
{ userId: 1, email: "sam@example.com" }
```

- **Signed** with `jwtSecret` so nobody can fake a token
- **Expires** after `1h` (`jwtExpiresIn`) so stolen tokens do not work forever

Libraries:

- `jwt.sign(payload, secret, { expiresIn })` → create token  
- `jwt.verify(token, secret)` → validate token (throws if bad/expired)

### 4. How the client sends the token

After login, the client stores the token and sends it on protected requests:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

`requireAuth` middleware:

1. Reads `Authorization` header  
2. Cuts off `"Bearer "`  
3. Verifies the token  
4. Puts decoded data on `req.user`  
5. Calls `next()` so the controller can run  

If missing/invalid → **401 Unauthorized**.

### 5. In-memory array (no database)

```js
let users = [];  // our "table"
```

Each user object looks like:

```js
{
  id: 1,
  name: "Samrawit",
  email: "sam@example.com",
  passwordHash: "$2a$10$...",  // bcrypt result
  createdAt: "2026-..."
}
```

**Limitation for teaching:** when the server restarts, the array is empty again. A real app would use a database.

---

## Try it (PowerShell)

### Register

```powershell
Invoke-RestMethod -Method POST -Uri http://localhost:4000/api/auth/register `
  -ContentType "application/json" `
  -Body '{"name":"Samrawit","email":"sam@example.com","password":"secret1"}'
```

You get back something like:

```json
{
  "success": true,
  "data": {
    "user": { "id": 1, "name": "Samrawit", "email": "sam@example.com", "createdAt": "..." },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

### Login

```powershell
Invoke-RestMethod -Method POST -Uri http://localhost:4000/api/auth/login `
  -ContentType "application/json" `
  -Body '{"email":"sam@example.com","password":"secret1"}'
```

### Protected profile (`/me`)

```powershell
$token = "PASTE_TOKEN_HERE"
Invoke-RestMethod -Uri http://localhost:4000/api/auth/me `
  -Headers @{ Authorization = "Bearer $token" }
```

Without a token → `401`.

---

## Status codes used

| Code | Meaning in this project |
|------|-------------------------|
| `200` | Login / profile OK |
| `201` | User registered |
| `400` | Validation failed |
| `401` | Bad credentials or missing/invalid JWT |
| `409` | Email already registered |
| `404` | Route or user not found |

---

## Security notes for students

1. Never return `passwordHash` to the client (`publicUser` strips it).  
2. Use the same error message for “email not found” and “wrong password” (avoids email fishing).  
3. In production: put `JWT_SECRET` in `.env`, use HTTPS, consider refresh tokens.  
4. Array storage is for learning only — use a real DB later.

---

## Classroom walkthrough (suggested)

1. Show `data/users.js` — “this is our fake database (array)”  
2. Register → show hashed password inside the array (log it once in class)  
3. Explain JWT parts on jwt.io (paste a token)  
4. Call `/me` without token → 401  
5. Call `/me` with token → profile  
6. Wait / use expired secret change → show invalid token  
7. Run `npm test`

---

## Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Run API |
| `npm run dev` | Auto-reload |
| `npm test` | Run auth tests |
