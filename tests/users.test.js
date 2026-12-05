
import { test, before, after } from "node:test";
import assert from "node:assert";
import request from "supertest";

import app from "../src/app.js";
import { pool, initDb } from "../src/db.js";

before(async () => {
  await initDb();
});

test("POST /users should create a user", async () => {
  const email = `test${Date.now()}@example.com`;

  try {
    const response = await request(app)
      .post("/users")
      .send({
        name: "Test User",
        email: email,
        password: "123456"
      });

    assert.strictEqual(response.status, 201);
    assert.strictEqual(response.body.user.email, email);

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    assert.strictEqual(result.rows.length, 1);
    assert.strictEqual(result.rows[0].name, "Test User");

  } finally {
    await pool.query(
      "DELETE FROM users WHERE email = $1",
      [email]
    );
  }
});

after(async () => {
  await pool.end();
});
