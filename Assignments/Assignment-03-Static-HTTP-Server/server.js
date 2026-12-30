const http = require('http');
const PORT = 3000;
const server = http.createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Powered-By', 'Node.js');
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Hello! Welcome to the Node.js HTTP server.');
  }
  if (req.method === 'GET' && req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'X-Page': 'about' });
    return res.end('<!doctype html><html><body><h1>About Page</h1><p>HTML response from Node.js.</p></body></html>');
  }
  if (req.method === 'GET' && req.url === '/info') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ server: 'Node.js', method: req.method, url: req.url, httpVersion: req.httpVersion }));
  }
  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: '404 Not Found', message: 'The requested route does not exist.' }));
});
server.listen(PORT, () => console.log(`Server URL: http://localhost:${PORT} (port ${PORT})`));
