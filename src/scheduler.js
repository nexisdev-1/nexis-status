import { EventEmitter } from 'node:events';
import { config } from './config.js';
import { history, monitors } from './db.js';
import { runCheck } from './checks/index.js';
import { notifyDown, notifyUp } from './notify.js';

export const events = new EventEmitter();
events.setMaxListeners(0);

const timers = new Map();
const running = new Set();

async function tick(id) {
  if (running.has(id)) return;
  const monitor = monitors.get(id);
  if (!monitor || monitor.paused) return;

  running.add(id);
  try {
    const result = await runCheck(monitor);
    const now = Date.now();
    history.record(id, now, result.ok, result.latency, result.message);

    const failStreak = result.ok ? 0 : monitor.fail_streak + 1;
    let status = monitor.status;
    let downSince = monitor.down_since;

    if (result.ok) {
      if (status === 'down' && downSince) notifyUp(monitor, downSince, result.latency);
      status = 'up';
      downSince = null;
    } else if (failStreak >= config.failThreshold || status === 'pending') {
      if (status !== 'down') {
        downSince = now;
        if (monitor.status !== 'pending') notifyDown(monitor, result.message);
      }
      status = 'down';
    } else {
      status = monitor.status === 'down' ? 'down' : 'degraded';
    }

    monitors.setState(id, {
      status,
      latency: result.latency,
      message: result.message,
      meta: result.meta ?? monitor.meta,
      fail_streak: failStreak,
      down_since: downSince,
      last_check: now,
    });

    events.emit('update', { id, status, latency: result.latency, message: result.message, ts: now, ok: result.ok });
  } finally {
    running.delete(id);
  }
}

export function schedule(monitor) {
  unschedule(monitor.id);
  if (monitor.paused) return;
  const intervalMs = Math.max(10, monitor.interval_sec) * 1000;
  timers.set(monitor.id, setInterval(() => tick(monitor.id), intervalMs));
  setTimeout(() => tick(monitor.id), 500);
}

export function unschedule(id) {
  clearInterval(timers.get(id));
  timers.delete(id);
}

export function checkNow(id) {
  return tick(id);
}

export function startScheduler() {
  monitors.all().forEach(schedule);
  const prune = () => history.prune(Date.now() - config.rawRetentionDays * 86_400_000);
  prune();
  setInterval(prune, 3_600_000).unref();
}
