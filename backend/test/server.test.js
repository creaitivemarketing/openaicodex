const http = require('http');
const assert = require('assert');
const server = require('../src/server');

const fetchJson = (path, method = 'GET', payload) =>
  new Promise((resolve, reject) => {
    const data = payload ? Buffer.from(JSON.stringify(payload)) : null;
    const options = {
      hostname: 'localhost',
      port: 5005,
      path,
      method,
      headers: data
        ? { 'Content-Type': 'application/json', 'Content-Length': data.length }
        : { 'Content-Type': 'application/json' }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, json: body ? JSON.parse(body) : {} });
        } catch (error) {
          reject(error);
        }
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(data);
    }
    req.end();
  });

const listener = server.listen(5005, async () => {
  try {
    const packagesResponse = await fetchJson('/api/packages');
    assert.strictEqual(packagesResponse.status, 200);
    assert.ok(Array.isArray(packagesResponse.json));

    const contactResponse = await fetchJson('/api/contact', 'POST', {
      name: 'Test Founder',
      email: 'founder@example.com',
      message: 'Tell me about your automation playbooks.'
    });
    assert.strictEqual(contactResponse.status, 200);
    assert.strictEqual(contactResponse.json.status, 'received');

    const notFoundResponse = await fetchJson('/missing');
    assert.strictEqual(notFoundResponse.status, 404);

    console.log('All server tests passed');
    listener.close();
  } catch (error) {
    console.error('Server test failed', error);
    listener.close(() => process.exit(1));
  }
});
