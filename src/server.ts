import http from 'http';
import dotenv from 'dotenv';
import handler from './api/cron.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const url = req.url || '';

  const parsedUrl = new URL(url, `http://${req.headers.host || 'localhost'}`);
  const pathname = parsedUrl.pathname;

  const query: Record<string, string> = {};
  parsedUrl.searchParams.forEach((value, key) => {
    query[key] = value;
  });

  const customReq = {
    headers: req.headers,
    query,
    method: req.method,
    url: req.url,
  };

  const customRes = {
    status: (code: number) => ({
      json: (data: any) => {
        res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(data));
      },
      send: (body: string) => {
        res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(body);
      }
    })
  };

  if (pathname === '/api/cron' || pathname === '/cron') {
    try {
      await handler(customReq, customRes);
    } catch (err: any) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, error: err.message || 'Internal Server Error' }));
    }
  } else {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      status: 'online',
      service: 'JIT Automation Engine — Domingos Guerra',
      endpoints: {
        cron: '/api/cron?secret=YOUR_CRON_SECRET'
      },
      timestamp: new Date().toISOString()
    }));
  }
});

server.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`JIT Automation Server running on port ${PORT}`);
});
