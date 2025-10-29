const http = require('http');
const url = require('url');
const { trainingPackages, serviceCatalog, automationPlaybooks, faqs } = require('./data');

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

const routes = {
  '/api/packages': () => trainingPackages,
  '/api/services': () => serviceCatalog,
  '/api/playbooks': () => automationPlaybooks,
  '/api/faqs': () => faqs
};

const collectRequestData = (request) =>
  new Promise((resolve) => {
    const chunks = [];
    request.on('data', (chunk) => chunks.push(chunk));
    request.on('end', () => {
      const raw = Buffer.concat(chunks).toString();
      resolve(raw ? JSON.parse(raw) : {});
    });
  });

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname || '';

  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers);
    res.end();
    return;
  }

  if (req.method === 'POST' && pathname === '/api/contact') {
    try {
      const body = await collectRequestData(req);
      if (!body.name || !body.email || !body.message) {
        res.writeHead(400, headers);
        res.end(JSON.stringify({ error: 'Missing required contact fields.' }));
        return;
      }
      const response = {
        status: 'received',
        timestamp: new Date().toISOString(),
        summary: `Thanks ${body.name}, our strategists will reach out within one business day.`
      };
      res.writeHead(200, headers);
      res.end(JSON.stringify(response));
      return;
    } catch (error) {
      res.writeHead(400, headers);
      res.end(JSON.stringify({ error: 'Invalid JSON payload.' }));
      return;
    }
  }

  if (req.method === 'GET' && routes[pathname]) {
    res.writeHead(200, headers);
    res.end(JSON.stringify(routes[pathname]()));
    return;
  }

  res.writeHead(404, headers);
  res.end(JSON.stringify({ error: 'Not found' }));
});

const PORT = process.env.PORT || 4000;

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`API server listening on port ${PORT}`);
  });
}

module.exports = server;
