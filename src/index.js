import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { config, credits } from './config.js';
import { createRouter } from './routes.js';
import { startScheduler } from './scheduler.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.disable('x-powered-by');
app.set('trust proxy', process.env.TRUST_PROXY === 'true');
app.use(express.json({ limit: '32kb' }));
app.use((_req, res, next) => {
  res.setHeader('X-Powered-By', credits.tagline);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});

app.use('/api', createRouter());
app.use(express.static(path.join(root, '..', 'public'), { extensions: ['html'] }));
app.get('/admin', (_req, res) => res.sendFile(path.join(root, '..', 'public', 'admin.html')));

startScheduler();

app.listen(config.port, () => {
  console.log(`\n  ${credits.name} v1.0.0 — ${credits.tagline}`);
  console.log(`  Status page  http://localhost:${config.port}`);
  console.log(`  Admin panel  http://localhost:${config.port}/admin\n`);
  if (!config.adminPassword) console.warn('  ADMIN_PASSWORD is not set. The admin panel stays locked until you set it.\n');
});
