import { Router } from 'express';
import { config, credits } from './config.js';
import { dayKey, history, monitors, settings } from './db.js';
import { MONITOR_TYPES } from './checks/index.js';
import { checkNow, events, schedule, unschedule } from './scheduler.js';
import { isAuthenticated, login, logout, requireAuth } from './auth.js';
import { notifyTest } from './notify.js';

const DAY = 86_400_000;

function uptimePct(row) {
  return row?.total ? Math.round((row.up / row.total) * 10000) / 100 : null;
}

function dailyBars(monitorId) {
  const rows = new Map(history.daily(monitorId, config.historyDays).map((r) => [r.day, r]));
  return Array.from({ length: config.historyDays }, (_, i) => {
    const day = dayKey(Date.now() - (config.historyDays - 1 - i) * DAY);
    const row = rows.get(day);
    return row
      ? {
          day,
          uptime: uptimePct(row),
          latency: row.latency_count ? Math.round(row.latency_sum / row.latency_count) : null,
        }
      : { day, uptime: null, latency: null };
  });
}

function aggregateUptime(bars, days) {
  const slice = bars.slice(-days).filter((b) => b.uptime != null);
  if (!slice.length) return null;
  return Math.round((slice.reduce((sum, b) => sum + b.uptime, 0) / slice.length) * 100) / 100;
}

function publicMonitor(m) {
  const bars = dailyBars(m.id);
  return {
    id: m.id,
    name: m.name,
    type: m.type,
    status: m.paused ? 'paused' : m.status,
    latency: m.latency,
    message: m.status === 'up' ? null : m.message,
    meta: m.meta,
    downSince: m.down_since,
    lastCheck: m.last_check,
    uptime: {
      day: uptimePct(history.uptimeSince(m.id, Date.now() - DAY)),
      month: aggregateUptime(bars, 30),
      quarter: aggregateUptime(bars, 90),
    },
    bars,
    recent: history.recent(m.id, 60).map((c) => ({ ts: c.ts, ok: Boolean(c.ok), latency: c.latency })),
  };
}

function overallStatus(list) {
  const active = list.filter((m) => m.status !== 'paused' && m.status !== 'pending');
  if (!active.length) return 'unknown';
  const down = active.filter((m) => m.status === 'down').length;
  if (down === active.length) return 'major';
  if (down || active.some((m) => m.status === 'degraded')) return 'partial';
  return 'operational';
}

function validateMonitor(body, partial = false) {
  const errors = [];
  const data = {};

  if (!partial || body.name !== undefined) {
    data.name = String(body.name || '').trim().slice(0, 80);
    if (!data.name) errors.push('Name is required');
  }
  if (!partial || body.type !== undefined) {
    data.type = String(body.type || '');
    if (!MONITOR_TYPES.includes(data.type)) errors.push(`Type must be one of ${MONITOR_TYPES.join(', ')}`);
  }
  if (!partial || body.target !== undefined) {
    data.target = String(body.target || '').trim().slice(0, 500);
    if (data.type !== 'heartbeat' && !data.target && !partial) errors.push('Target is required');
  }
  if (body.interval_sec !== undefined || !partial) {
    data.interval_sec = Math.min(3600, Math.max(10, Number(body.interval_sec) || 60));
  }
  if (body.timeout_ms !== undefined || !partial) {
    data.timeout_ms = Math.min(60_000, Math.max(1000, Number(body.timeout_ms) || 10_000));
  }
  if (body.is_public !== undefined || !partial) data.is_public = body.is_public === false ? 0 : 1;
  if (body.paused !== undefined || !partial) data.paused = body.paused ? 1 : 0;
  if (body.sort_order !== undefined || !partial) data.sort_order = Number(body.sort_order) || 0;

  return { data, errors };
}

function badgeSvg(label, value, color) {
  const w = (text) => Math.round(text.length * 6.6 + 12);
  const lw = w(label);
  const vw = w(value);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${lw + vw}" height="20" role="img" aria-label="${label}: ${value}">
<rect width="${lw}" height="20" fill="#16161a"/><rect x="${lw}" width="${vw}" height="20" fill="${color}"/>
<g fill="#fff" font-family="Verdana,DejaVu Sans,sans-serif" font-size="11" text-anchor="middle">
<text x="${lw / 2}" y="14">${label}</text><text x="${lw + vw / 2}" y="14">${value}</text></g></svg>`;
}

const escapeXml = (s) => String(s).replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]);

export function createRouter() {
  const api = Router();

  api.get('/meta', (_req, res) => res.json({ ...settings.public(), credits }));

  api.get('/status', (_req, res) => {
    const list = monitors.all().filter((m) => m.is_public).map(publicMonitor);
    res.json({ ...settings.public(), overall: overallStatus(list), monitors: list, generatedAt: Date.now() });
  });

  api.get('/events', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
    res.write('retry: 5000\n\n');
    const admin = isAuthenticated(req);
    const onUpdate = (payload) => {
      const monitor = monitors.get(payload.id);
      if (!monitor || (!monitor.is_public && !admin)) return;
      res.write(`event: update\ndata: ${JSON.stringify(payload)}\n\n`);
    };
    const ping = setInterval(() => res.write(': ping\n\n'), 25_000);
    events.on('update', onUpdate);
    req.on('close', () => {
      clearInterval(ping);
      events.off('update', onUpdate);
    });
  });

  api.all('/push/:token', (req, res) => {
    const monitor = monitors.byToken(req.params.token);
    if (!monitor) return res.status(404).json({ ok: false, error: 'Unknown token' });
    monitors.touchPush(monitor.id, Date.now());
    if (monitor.status !== 'up') checkNow(monitor.id);
    res.json({ ok: true });
  });

  api.get('/badge/:id.svg', (req, res) => {
    const monitor = monitors.get(Number(req.params.id));
    res.setHeader('Content-Type', 'image/svg+xml');
    res.setHeader('Cache-Control', 'no-cache, max-age=0');
    if (!monitor || !monitor.is_public) return res.status(404).send(badgeSvg('status', 'not found', '#71717a'));
    const kind = req.query.type === 'uptime' ? 'uptime' : 'status';
    if (kind === 'uptime') {
      const pct = aggregateUptime(dailyBars(monitor.id), 30);
      const color = pct == null ? '#71717a' : pct >= 99 ? '#22c55e' : pct >= 95 ? '#eab308' : '#ef4444';
      return res.send(badgeSvg('uptime 30d', pct == null ? 'n/a' : `${pct}%`, color));
    }
    const colors = { up: '#22c55e', degraded: '#eab308', down: '#ef4444' };
    res.send(badgeSvg(escapeXml(monitor.name.toLowerCase()), monitor.paused ? 'paused' : monitor.status, colors[monitor.status] || '#71717a'));
  });

  api.post('/login', login);
  api.post('/logout', logout);
  api.get('/me', (req, res) => res.json({ authenticated: isAuthenticated(req), passwordSet: Boolean(config.adminPassword) }));

  api.get('/admin/monitors', requireAuth, (_req, res) => {
    res.json(monitors.all().map((m) => ({ ...publicMonitor(m), ...m, bars: undefined, recent: undefined })));
  });

  api.post('/admin/monitors', requireAuth, (req, res) => {
    const { data, errors } = validateMonitor(req.body);
    if (errors.length) return res.status(400).json({ error: errors.join(', ') });
    const monitor = monitors.create(data);
    schedule(monitor);
    res.status(201).json(monitor);
  });

  api.put('/admin/monitors/:id', requireAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!monitors.get(id)) return res.status(404).json({ error: 'Not found' });
    const { data, errors } = validateMonitor(req.body, true);
    if (errors.length) return res.status(400).json({ error: errors.join(', ') });
    const monitor = monitors.update(id, data);
    schedule(monitor);
    res.json(monitor);
  });

  api.post('/admin/monitors/:id/check', requireAuth, async (req, res) => {
    const id = Number(req.params.id);
    if (!monitors.get(id)) return res.status(404).json({ error: 'Not found' });
    await checkNow(id);
    res.json(monitors.get(id));
  });

  api.delete('/admin/monitors/:id', requireAuth, (req, res) => {
    const id = Number(req.params.id);
    unschedule(id);
    monitors.remove(id);
    res.json({ ok: true });
  });

  api.get('/admin/settings', requireAuth, (_req, res) => {
    res.json({ ...settings.public(), webhook_url: settings.get('webhook_url') || '' });
  });

  api.put('/admin/settings', requireAuth, (req, res) => {
    const { title, description, webhook_url: webhook } = req.body || {};
    if (title !== undefined) settings.set('title', String(title).trim().slice(0, 80) || 'Service Status');
    if (description !== undefined) settings.set('description', String(description).trim().slice(0, 200));
    if (webhook !== undefined) {
      const value = String(webhook).trim();
      if (value && !/^https:\/\/(?:\w+\.)?discord(?:app)?\.com\/api\/webhooks\//.test(value)) {
        return res.status(400).json({ error: 'That does not look like a Discord webhook URL' });
      }
      settings.set('webhook_url', value);
    }
    res.json({ ok: true });
  });

  api.post('/admin/settings/test-webhook', requireAuth, async (_req, res) => {
    const result = await notifyTest();
    res.status(result.ok ? 200 : 400).json(result);
  });

  return api;
}
