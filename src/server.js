const app = require("./app");
const config = require("./config");

app.listen(config.port, () => {
  console.log(`Auth API running at http://localhost:${config.port}`);
  console.log(`Register:  POST http://localhost:${config.port}/api/auth/register`);
  console.log(`Login:     POST http://localhost:${config.port}/api/auth/login`);
  console.log(`Profile:   GET  http://localhost:${config.port}/api/auth/me  (needs Bearer token)`);
});
