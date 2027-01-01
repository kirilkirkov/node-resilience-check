// Test fixture: a service that shuts down with server.close() alone, so connections
// that were busy at the signal stay open until keepAliveTimeout.
import { createServer } from 'node:http';

const server = createServer({ keepAliveTimeout: 60_000 }, (req, res) => {
  setTimeout(() => res.end('ok'), req.url === '/slow' ? 500 : 0);
}).listen(Number(process.env.PORT), '127.0.0.1');

process.once('SIGTERM', () => server.close(() => process.exit(0)));
