const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../index');

test('GET / returns welcome JSON', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'running');
  } finally {
    server.close();
  }
});
