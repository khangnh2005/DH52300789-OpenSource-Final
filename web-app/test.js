const assert = require('assert');
const http = require('http');
const app = require('./index');

function get(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        resolve({ statusCode: res.statusCode, body });
      });
    }).on('error', reject);
  });
}

const server = app.listen(0, async () => {
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    const home = await get(`${baseUrl}/`);
    assert.strictEqual(home.statusCode, 200, 'GET / should return 200');
    assert.ok(home.body.includes('DH52300789'), 'Homepage must include MSSV');
    assert.ok(home.body.includes('Nguyễn Hoàng Khang'), 'Homepage must include full name');
    assert.ok(home.body.includes('Status: Running'), 'Homepage must include Status: Running');

    const health = await get(`${baseUrl}/health`);
    assert.strictEqual(health.statusCode, 200, 'GET /health should return 200');
    const data = JSON.parse(health.body);
    assert.strictEqual(data.status, 'Running');
    assert.strictEqual(data.mssv, 'DH52300789');

    console.log('All web-app tests passed!');
    server.close(() => process.exit(0));
  } catch (err) {
    console.error('Test failed:', err);
    server.close(() => process.exit(1));
  }
});
