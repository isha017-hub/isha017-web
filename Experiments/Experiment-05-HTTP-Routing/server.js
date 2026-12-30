const http = require('http');
let items = [{ id: 1, name: 'Notebook' }];
let nextId = 2;

async function readBody(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  const url = new URL(req.url, 'http://localhost:3000');
  const match = url.pathname.match(/^\/items(?:\/(\d+))?$/);

  if (!match) {
    res.writeHead(404); return res.end(JSON.stringify({ message: 'Route not found' }));
  }

  const id = Number(match[1]);
  try {
    if (req.method === 'GET' && !match[1]) return res.end(JSON.stringify(items));
    if (req.method === 'POST' && !match[1]) {
      const body = await readBody(req);
      if (!body.name) { res.writeHead(400); return res.end(JSON.stringify({ message: 'name is required' })); }
      const item = { id: nextId++, name: body.name };
      items.push(item); res.writeHead(201); return res.end(JSON.stringify(item));
    }
    const index = items.findIndex(item => item.id === id);
    if (index < 0) { res.writeHead(404); return res.end(JSON.stringify({ message: 'Item not found' })); }
    if (req.method === 'GET') return res.end(JSON.stringify(items[index]));
    if (req.method === 'PUT') {
      const body = await readBody(req);
      items[index] = { ...items[index], ...body, id };
      return res.end(JSON.stringify(items[index]));
    }
    if (req.method === 'DELETE') {
      const deleted = items.splice(index, 1)[0];
      return res.end(JSON.stringify(deleted));
    }
    res.writeHead(405); res.end(JSON.stringify({ message: 'Method not allowed' }));
  } catch (error) {
    res.writeHead(400); res.end(JSON.stringify({ message: 'Invalid JSON body' }));
  }
});

server.listen(3000, () => console.log('HTTP routes: http://localhost:3000/items'));
