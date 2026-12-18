const $ = (id) => document.getElementById(id);

const TYPE_LABEL = { http: 'HTTP', tcp: 'TCP', fivem: 'FiveM', minecraft: 'Minecraft', heartbeat: 'Bot' };
const STATUS_LABEL = { up: 'Operational', degraded: 'Degraded', down: 'Down', paused: 'Paused', pending: 'Pending' };
const OVERALL_LABEL = {
  operational: 'All systems operational',
  partial: 'Some systems are experiencing issues',
  major: 'Major outage',
  unknown: 'Waiting for the first checks',
};

const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtPct = (v) => (v == null ? '—' : `${v.toFixed(v === 100 ? 0 : 2)}%`);

function timeAgo(ts) {
  if (!ts) return 'never';
  const s = Math.max(1, Math.round((Date.now() - ts) / 1000));
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

function barClass(uptime) {
  if (uptime == null) return '';
  if (uptime >= 99) return 'up';
  if (uptime >= 90) return 'warn';
  return 'down';
}

function sparkline(points) {
  const values = points.filter((p) => p.ok && p.latency != null).map((p) => p.latency);
  if (values.length < 2) return '';
  const w = 600;
  const h = 44;
  const max = Math.max(...values) * 1.15 || 1;
  const step = w / (values.length - 1);
  const coords = values.map((v, i) => `${(i * step).toFixed(1)},${(h - (v / max) * (h - 4) - 2).toFixed(1)}`);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <polygon points="0,${h} ${coords.join(' ')} ${w},${h}" fill="url(#g)"/>
    <polyline points="${coords.join(' ')}" fill="none" stroke="#fff" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
  </svg>`;
}

function detailLine(m) {
  if (m.status === 'down' || m.status === 'degraded') {
    const since = m.downSince ? ` · since ${timeAgo(m.downSince)}` : '';
    return `<div class="monitor-detail down">${escapeHtml(m.message || 'Not responding')}${since}</div>`;
  }
  const parts = [];
  if (m.meta?.players != null) parts.push(`${m.meta.players}${m.meta.maxPlayers ? ` / ${m.meta.maxPlayers}` : ''} players`);
  if (m.meta?.hostname) parts.push(escapeHtml(m.meta.hostname));
  if (m.meta?.motd && !m.meta?.hostname) parts.push(escapeHtml(m.meta.motd));
  if (m.meta?.version) parts.push(escapeHtml(m.meta.version));
  return `<div class="monitor-detail">${parts.join(' · ')}</div>`;
}

function renderMonitor(m) {
  const bars = m.bars
    .map((b) => `<span class="${barClass(b.uptime)}" data-day="${b.day}" data-uptime="${b.uptime ?? ''}" data-latency="${b.latency ?? ''}"></span>`)
    .join('');
  const latency = m.latency != null && m.status !== 'down' ? `<span>Latency <b>${m.latency}ms</b></span>` : '';
  return `<article class="card monitor" data-id="${m.id}">
    <div class="monitor-head">
      <span class="dot ${m.status}" title="${STATUS_LABEL[m.status] || m.status}"></span>
      <span class="monitor-name">${escapeHtml(m.name)}</span>
      <span class="tag">${TYPE_LABEL[m.type] || m.type}</span>
      <div class="monitor-stats">${latency}<span>24h <b>${fmtPct(m.uptime.day)}</b></span><span>90d <b>${fmtPct(m.uptime.quarter)}</b></span></div>
    </div>
    ${detailLine(m)}
    <div class="bars">${bars}</div>
    <div class="bars-legend"><span>90 days ago</span><span>${fmtPct(m.uptime.month)} last 30 days</span><span>Today</span></div>
    ${sparkline(m.recent)}
  </article>`;
}

let lastData = null;

function render(data) {
  lastData = data;
  document.title = data.title;
  $('site-title').textContent = data.title;
  $('page-title').textContent = data.title;
  $('page-description').textContent = data.description || '';

  const banner = $('banner');
  banner.className = `banner ${data.overall}`;
  $('banner-dot').className = `dot ${data.overall}`;
  $('banner-text').textContent = OVERALL_LABEL[data.overall];
  $('banner-updated').textContent = `Updated ${timeAgo(data.generatedAt)}`;

  $('monitors').innerHTML = data.monitors.length
    ? data.monitors.map(renderMonitor).join('')
    : '<div class="card empty">No public monitors yet. Add one from the admin panel.</div>';
}

async function load() {
  try {
    const res = await fetch('/api/status');
    render(await res.json());
  } catch {
    $('banner-text').textContent = 'Unable to reach the status server';
  }
}

let reloadTimer = null;
function scheduleReload() {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(load, 400);
}

function connect() {
  const source = new EventSource('/api/events');
  source.addEventListener('update', scheduleReload);
  source.onerror = () => {
    source.close();
    setTimeout(connect, 5000);
  };
}

const tooltip = $('tooltip');
document.addEventListener('mouseover', (e) => {
  const bar = e.target.closest('.bars span');
  if (!bar) return tooltip.classList.remove('show');
  const { day, uptime, latency } = bar.dataset;
  const date = new Date(`${day}T00:00:00Z`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  tooltip.innerHTML = uptime === ''
    ? `<b>${date}</b><br><span class="muted">No data</span>`
    : `<b>${date}</b><br>${Number(uptime).toFixed(2)}% uptime${latency ? ` · ${latency}ms avg` : ''}`;
  const rect = bar.getBoundingClientRect();
  tooltip.classList.add('show');
  const left = Math.min(window.innerWidth - tooltip.offsetWidth - 8, Math.max(8, rect.left + rect.width / 2 - tooltip.offsetWidth / 2));
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;
});

setInterval(() => {
  $('footer-time').textContent = new Date().toLocaleTimeString();
  if (lastData) $('banner-updated').textContent = `Updated ${timeAgo(lastData.generatedAt)}`;
}, 1000);
setInterval(load, 60_000);

load();
connect();
