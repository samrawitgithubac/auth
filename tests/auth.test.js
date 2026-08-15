const request = require("supertest");
const app = require("../src/app");
const usersData = require("../src/data/users");

beforeEach(() => {
  usersData.reset([]);
});

describe("POST /api/auth/register", () => {
  test("creates user and returns JWT", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Samrawit",
      email: "sam@example.com",
      password: "secret1",
    });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe("sam@example.com");
    expect(res.body.data.user.passwordHash).toBeUndefined();
    expect(typeof res.body.data.token).toBe("string");
  });

  test("rejects duplicate email", async () => {
    await request(app).post("/api/auth/register").send({
      name: "A",
      email: "a@example.com",
      password: "secret1",
    });

    const res = await request(app).post("/api/auth/register").send({
      name: "B",
      email: "a@example.com",
      password: "secret1",
    });

    expect(res.status).toBe(409);
  });
});

describe("POST /api/auth/login", () => {
  test("returns token for valid credentials", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Sam",
      email: "sam@example.com",
      password: "secret1",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "sam@example.com",
      password: "secret1",
    });

    expect(res.status).toBe(200);
    expect(res.body.data.token).toBeDefined();
  });

  test("rejects wrong password", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Sam",
      email: "sam@example.com",
      password: "secret1",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "sam@example.com",
      password: "wrong",
    });

    expect(res.status).toBe(401);
  });
});

describe("GET /api/auth/me", () => {
  test("returns profile with valid token", async () => {
    const reg = await request(app).post("/api/auth/register").send({
      name: "Sam",
      email: "sam@example.com",
      password: "secret1",
    });

    const token = reg.body.data.token;
    const res = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe("sam@example.com");
  });

  test("rejects missing token", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });
});
