const request = require('supertest');
const fs = require('fs');
const path = require('path');
const app = require('../src/app');

const filePath = path.join(__dirname, '../src/data/todos.json');

// Reset file before each test
beforeEach(() => {
  fs.writeFileSync(filePath, "[]");
});

test("GET /api/todos should return empty array", async () => {
  const res = await request(app).get('/api/todos');
  expect(res.statusCode).toBe(200);
  expect(res.body).toEqual([]);
});

test("POST /api/todos should create a todo", async () => {
  const res = await request(app)
    .post('/api/todos')
    .send({ title: "Test Task" });

  expect(res.statusCode).toBe(201);
  expect(res.body.title).toBe("Test Task");
});
