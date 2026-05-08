const test = require('node:test');
const assert = require('node:assert');

// Mock request/response for basic logic verification
test('Health Check Endpoint', async (t) => {
  const response = await fetch('http://localhost:8080/api/health');
  assert.strictEqual(response.status, 200);
  const data = await response.json();
  assert.strictEqual(data.status, 'ok');
});

test('Agent List Endpoint', async (t) => {
  const response = await fetch('http://localhost:8080/api/agents');
  assert.strictEqual(response.status, 200);
  const data = await response.json();
  assert.ok(Array.isArray(data));
  assert.ok(data.length > 0);
});

test('Validation: Empty Plan Request', async (t) => {
  const response = await fetch('http://localhost:8080/api/trip/plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  assert.strictEqual(response.status, 400);
  const data = await response.json();
  assert.ok(data.error);
  assert.ok(data.messages.length > 0);
});
