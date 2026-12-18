import crypto from 'node:crypto';
import { config } from './config.js';
import { settings } from './db.js';

const COOKIE = 'nexis_session';
const TTL_MS = 7 * 86_400_000;
const attempts = new Map();

const sign = (payload) => crypto.createHmac('sha256', settings.get('session_secret')).update(payload).digest('base64url');

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && crypto.timingSafeEqual(left, right);
}

function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

export function isAuthenticated(req) {
  const token = readCookie(req, COOKIE);
  if (!token) return false;
  const [expires, signature] = token.split('.');
  return Number(expires) > Date.now() && safeEqual(signature, sign(expires));
}

export function requireAuth(req, res, next) {
  if (isAuthenticated(req)) return next();
  res.status(401).json({ error: 'Unauthorized' });
}

export function login(req, res) {
  if (!config.adminPassword) {
    return res.status(503).json({ error: 'ADMIN_PASSWORD is not set on the server' });
  }

  const ip = req.ip;
  const entry = attempts.get(ip) || { count: 0, until: 0 };
  if (entry.until > Date.now()) {
    return res.status(429).json({ error: 'Too many attempts. Try again in a minute.' });
  }

  if (!safeEqual(req.body?.password ?? '', config.adminPassword)) {
    entry.count += 1;
    if (entry.count >= 5) Object.assign(entry, { count: 0, until: Date.now() + 60_000 });
    attempts.set(ip, entry);
    return res.status(401).json({ error: 'Wrong password' });
  }

  attempts.delete(ip);
  const expires = String(Date.now() + TTL_MS);
  const secure = req.secure ? '; Secure' : '';
  res.setHeader(
    'Set-Cookie',
    `${COOKIE}=${expires}.${sign(expires)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${TTL_MS / 1000}${secure}`,
  );
  res.json({ ok: true });
}

export function logout(_req, res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`);
  res.json({ ok: true });
}
