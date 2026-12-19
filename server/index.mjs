import { createServer } from 'node:http';
import { summarize } from './data.mjs';

createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method === 'GET' && url.pathname === '/api/dashboard') {
    const period = Number(url.searchParams.get('period') || 6);
    const category = url.searchParams.get('category') || '';
    res.end(JSON.stringify(summarize(period, category)));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ detail: 'Ruta no encontrada' }));
  }
}).listen(3001, '127.0.0.1', () => console.log('API disponible en http://127.0.0.1:3001'));
