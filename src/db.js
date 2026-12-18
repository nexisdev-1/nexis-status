import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import Database from 'better-sqlite3';
import { config } from './config.js';

fs.mkdirSync(config.dataDir, { recursive: true });

export const db = new Database(path.join(config.dataDir, 'nexis-status.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS monitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    target TEXT NOT NULL DEFAULT '',
    interval_sec INTEGER NOT NULL DEFAULT 60,
    timeout_ms INTEGER NOT NULL DEFAULT 10000,
    is_public INTEGER NOT NULL DEFAULT 1,
    paused INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    push_token TEXT UNIQUE,
    status TEXT NOT NULL DEFAULT 'pending',
    latency INTEGER,
    message TEXT,
    meta TEXT,
    fail_streak INTEGER NOT NULL DEFAULT 0,
    down_since INTEGER,
    last_check INTEGER,
    last_push INTEGER,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    monitor_id INTEGER NOT NULL REFERENCES monitors(id) ON DELETE CASCADE,
    ts INTEGER NOT NULL,
    ok INTEGER NOT NULL,
    latency INTEGER,
    message TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_checks_monitor_ts ON checks(monitor_id, ts);

  CREATE TABLE IF NOT EXISTS daily (
    monitor_id INTEGER NOT NULL REFERENCES monitors(id) ON DELETE CASCADE,
    day TEXT NOT NULL,
    up INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL DEFAULT 0,
    latency_sum INTEGER NOT NULL DEFAULT 0,
    latency_count INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (monitor_id, day)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

const defaults = {
  title: 'Service Status',
  description: 'Live status of our bots, game servers and services.',
  webhook_url: '',
  session_secret: crypto.randomBytes(32).toString('hex'),
};

const insertDefault = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
for (const [key, value] of Object.entries(defaults)) insertDefault.run(key, value);

const getSettingStmt = db.prepare('SELECT value FROM settings WHERE key = ?');
const setSettingStmt = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');

export const settings = {
  get: (key) => getSettingStmt.get(key)?.value ?? null,
  set: (key, value) => setSettingStmt.run(key, value == null ? null : String(value)),
  public: () => ({ title: settings.get('title'), description: settings.get('description') }),
};

const MONITOR_FIELDS = ['name', 'type', 'target', 'interval_sec', 'timeout_ms', 'is_public', 'paused', 'sort_order'];

function rowToMonitor(row) {
  if (!row) return null;
  return {
    ...row,
    is_public: Boolean(row.is_public),
    paused: Boolean(row.paused),
    meta: row.meta ? JSON.parse(row.meta) : null,
  };
}

export const monitors = {
  all: () => db.prepare('SELECT * FROM monitors ORDER BY sort_order, id').all().map(rowToMonitor),
  get: (id) => rowToMonitor(db.prepare('SELECT * FROM monitors WHERE id = ?').get(id)),
  byToken: (token) => rowToMonitor(db.prepare('SELECT * FROM monitors WHERE push_token = ?').get(token)),

  create(data) {
    const token = data.type === 'heartbeat' ? crypto.randomBytes(16).toString('hex') : null;
    const info = db
      .prepare(
        `INSERT INTO monitors (name, type, target, interval_sec, timeout_ms, is_public, paused, sort_order, push_token, created_at)
         VALUES (@name, @type, @target, @interval_sec, @timeout_ms, @is_public, @paused, @sort_order, @push_token, @created_at)`,
      )
      .run({ ...data, push_token: token, created_at: Date.now() });
    return monitors.get(info.lastInsertRowid);
  },

  update(id, data) {
    const fields = MONITOR_FIELDS.filter((f) => data[f] !== undefined);
    if (!fields.length) return monitors.get(id);
    db.prepare(`UPDATE monitors SET ${fields.map((f) => `${f} = @${f}`).join(', ')} WHERE id = @id`).run({ ...data, id });
    const current = monitors.get(id);
    if (current.type === 'heartbeat' && !current.push_token) {
      db.prepare('UPDATE monitors SET push_token = ? WHERE id = ?').run(crypto.randomBytes(16).toString('hex'), id);
    }
    return monitors.get(id);
  },

  remove: (id) => db.prepare('DELETE FROM monitors WHERE id = ?').run(id),

  setState(id, state) {
    db.prepare(
      `UPDATE monitors SET status = @status, latency = @latency, message = @message, meta = @meta,
       fail_streak = @fail_streak, down_since = @down_since, last_check = @last_check WHERE id = @id`,
    ).run({ ...state, meta: state.meta ? JSON.stringify(state.meta) : null, id });
  },

  touchPush: (id, ts) => db.prepare('UPDATE monitors SET last_push = ? WHERE id = ?').run(ts, id),
};

const insertCheck = db.prepare('INSERT INTO checks (monitor_id, ts, ok, latency, message) VALUES (?, ?, ?, ?, ?)');
const upsertDaily = db.prepare(`
  INSERT INTO daily (monitor_id, day, up, total, latency_sum, latency_count)
  VALUES (@monitor_id, @day, @up, 1, @latency, @has_latency)
  ON CONFLICT(monitor_id, day) DO UPDATE SET
    up = up + excluded.up,
    total = total + 1,
    latency_sum = latency_sum + excluded.latency_sum,
    latency_count = latency_count + excluded.latency_count
`);

export const dayKey = (ts) => new Date(ts).toISOString().slice(0, 10);

export const history = {
  record: db.transaction((monitorId, ts, ok, latency, message) => {
    insertCheck.run(monitorId, ts, ok ? 1 : 0, latency ?? null, message ?? null);
    upsertDaily.run({
      monitor_id: monitorId,
      day: dayKey(ts),
      up: ok ? 1 : 0,
      latency: ok && latency != null ? latency : 0,
      has_latency: ok && latency != null ? 1 : 0,
    });
  }),

  recent: (monitorId, limit = 60) =>
    db
      .prepare('SELECT ts, ok, latency FROM checks WHERE monitor_id = ? ORDER BY ts DESC LIMIT ?')
      .all(monitorId, limit)
      .reverse(),

  daily: (monitorId, days) =>
    db
      .prepare('SELECT day, up, total, latency_sum, latency_count FROM daily WHERE monitor_id = ? AND day >= ? ORDER BY day')
      .all(monitorId, dayKey(Date.now() - (days - 1) * 86_400_000)),

  uptimeSince: (monitorId, since) =>
    db.prepare('SELECT SUM(ok) AS up, COUNT(*) AS total FROM checks WHERE monitor_id = ? AND ts >= ?').get(monitorId, since),

  prune: (olderThan) => db.prepare('DELETE FROM checks WHERE ts < ?').run(olderThan),
};
