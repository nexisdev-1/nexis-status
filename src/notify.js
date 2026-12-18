import { settings } from './db.js';
import { credits } from './config.js';

const COLORS = { down: 0xef4444, up: 0x22c55e, info: 0x1ea7ff };

function formatDuration(ms) {
  const s = Math.max(1, Math.round(ms / 1000));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const parts = [d && `${d}d`, h && `${h}h`, m && `${m}m`, !d && !h && `${s % 60}s`].filter(Boolean);
  return parts.join(' ');
}

export async function sendDiscord(embed, webhookUrl = settings.get('webhook_url')) {
  if (!webhookUrl) return { ok: false, error: 'No webhook configured' };
  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: settings.get('title') || credits.name,
        embeds: [{ ...embed, timestamp: new Date().toISOString(), footer: { text: `${credits.name} · ${credits.tagline}` } }],
      }),
    });
    return res.ok ? { ok: true } : { ok: false, error: `Discord responded ${res.status}` };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

export function notifyDown(monitor, message) {
  return sendDiscord({
    title: `${monitor.name} is down`,
    description: message || 'The service stopped responding.',
    color: COLORS.down,
    fields: [
      { name: 'Type', value: monitor.type.toUpperCase(), inline: true },
      { name: 'Target', value: monitor.type === 'heartbeat' ? 'Push heartbeat' : `\`${monitor.target}\``, inline: true },
    ],
  });
}

export function notifyUp(monitor, downSince, latency) {
  const fields = [{ name: 'Downtime', value: formatDuration(Date.now() - downSince), inline: true }];
  if (latency != null) fields.push({ name: 'Latency', value: `${latency} ms`, inline: true });
  return sendDiscord({ title: `${monitor.name} is back up`, color: COLORS.up, fields });
}

export function notifyTest() {
  return sendDiscord({
    title: 'Webhook connected',
    description: 'Down and recovery alerts will be posted in this channel.',
    color: COLORS.info,
  });
}
