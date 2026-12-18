const $ = (id) => document.getElementById(id);

const TYPES = {
  http: { label: 'Website', target: 'URL', placeholder: 'https://example.com', hint: 'Up when the page answers with a status below 400.' },
  tcp: { label: 'TCP Port', target: 'Host:Port', placeholder: '45.83.104.12:25501', hint: 'Up when the port accepts a connection.' },
  fivem: { label: 'FiveM', target: 'Server address', placeholder: '185.217.0.44:30120', hint: 'Reads player count and server name from FXServer.' },
  minecraft: { label: 'Minecraft', target: 'Server address', placeholder: 'play.example.com:25565', hint: 'Reads players, version and MOTD. Port defaults to 25565.' },
  heartbeat: { label: 'Discord Bot', target: null, hint: '' },
};

const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let monitorsCache = [];
let editing = null;
let selectedType = 'http';
let toastTimer;

function toast(message, isError = false) {
  const el = $('toast');
  el.textContent = message;
  el.className = `toast show${isError ? ' error' : ''}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.className = 'toast'), 3000);
}

async function api(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/login') showLogin();
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

function showLogin(hint) {
  $('login-view').hidden = false;
  $('dashboard-view').hidden = true;
  $('top-actions').hidden = true;
  if (hint) $('login-hint').textContent = hint;
  $('password').focus();
}

async function showDashboard() {
  $('login-view').hidden = true;
  $('dashboard-view').hidden = false;
  $('top-actions').hidden = false;
  await Promise.all([loadMonitors(), loadSettings()]);
}

function pushUrl(token) {
  return `${location.origin}/api/push/${token}`;
}

function renderRows() {
  const rows = $('monitor-rows');
  $('no-monitors').hidden = monitorsCache.length > 0;
  const down = monitorsCache.filter((m) => m.status === 'down' && !m.paused).length;
  $('summary').textContent = `${monitorsCache.length} monitor${monitorsCache.length === 1 ? '' : 's'}${down ? ` · ${down} down` : ' · all good'}`;

  rows.innerHTML = monitorsCache
    .map((m) => {
      const status = m.paused ? 'paused' : m.status;
      const target = m.type === 'heartbeat' ? 'Push heartbeat' : m.target;
      return `<tr data-id="${m.id}">
        <td><div class="cell-name"><span class="dot ${status}"></span>${escapeHtml(m.name)}<span class="tag">${TYPES[m.type]?.label || m.type}</span>${m.is_public ? '' : '<span class="tag">Hidden</span>'}</div></td>
        <td><span class="pill ${status}"><span class="dot ${status}"></span>${status}</span></td>
        <td class="hide-sm"><div class="cell-target mono">${escapeHtml(target)}</div></td>
        <td class="hide-sm mono">${m.latency != null ? `${m.latency}ms` : '—'}</td>
        <td class="hide-sm mono">${m.uptime?.day != null ? `${m.uptime.day}%` : '—'}</td>
        <td><div class="row-actions"><button class="btn sm" data-check="${m.id}">Check now</button></div></td>
      </tr>`;
    })
    .join('');
}

async function loadMonitors() {
  monitorsCache = await api('/admin/monitors');
  renderRows();
}

async function loadSettings() {
  const s = await api('/admin/settings');
  $('s-title').value = s.title || '';
  $('s-description').value = s.description || '';
  $('s-webhook').value = s.webhook_url || '';
}

function renderTypeGrid() {
  $('type-grid').innerHTML = Object.entries(TYPES)
    .map(([key, t]) => `<button type="button" class="type-option${key === selectedType ? ' active' : ''}" data-type="${key}">${t.label}</button>`)
    .join('');
  const t = TYPES[selectedType];
  $('target-field').hidden = !t.target;
  $('timeout-field').hidden = selectedType === 'heartbeat';
  $('m-target').required = Boolean(t.target);
  if (t.target) {
    $('target-label').textContent = t.target;
    $('m-target').placeholder = t.placeholder;
    $('target-hint').textContent = t.hint;
  }
  const token = editing?.type === 'heartbeat' && selectedType === 'heartbeat' ? editing.push_token : null;
  $('push-box').hidden = selectedType !== 'heartbeat';
  $('push-url').textContent = token ? pushUrl(token) : 'Save the monitor to generate its heartbeat URL.';
}

function openDialog(monitor = null) {
  editing = monitor;
  selectedType = monitor?.type || 'http';
  $('dialog-title').textContent = monitor ? 'Edit monitor' : 'Add monitor';
  $('m-name').value = monitor?.name || '';
  $('m-target').value = monitor?.target || '';
  $('m-interval').value = monitor?.interval_sec || 60;
  $('m-timeout').value = monitor?.timeout_ms || 10000;
  $('m-public').checked = monitor ? monitor.is_public : true;
  $('m-paused').checked = monitor ? monitor.paused : false;
  $('delete-monitor').hidden = !monitor;
  $('monitor-error').textContent = '';
  renderTypeGrid();
  $('monitor-dialog').showModal();
  $('m-name').focus();
}

$('type-grid').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-type]');
  if (!btn) return;
  selectedType = btn.dataset.type;
  renderTypeGrid();
});

$('push-url').addEventListener('click', () => {
  if (!editing?.push_token) return;
  navigator.clipboard?.writeText(pushUrl(editing.push_token));
  toast('Heartbeat URL copied');
});

$('add-monitor').addEventListener('click', () => openDialog());

$('monitor-rows').addEventListener('click', async (e) => {
  const check = e.target.closest('[data-check]');
  if (check) {
    e.stopPropagation();
    check.disabled = true;
    try {
      await api(`/admin/monitors/${check.dataset.check}/check`, { method: 'POST' });
      await loadMonitors();
      toast('Check complete');
    } catch (err) {
      toast(err.message, true);
    }
    return;
  }
  const row = e.target.closest('tr[data-id]');
  if (row) openDialog(monitorsCache.find((m) => m.id === Number(row.dataset.id)));
});

$('monitor-form').addEventListener('submit', async (e) => {
  if (e.submitter?.value !== 'save') return;
  e.preventDefault();
  const body = {
    name: $('m-name').value,
    type: selectedType,
    target: selectedType === 'heartbeat' ? '' : $('m-target').value,
    interval_sec: Number($('m-interval').value),
    timeout_ms: Number($('m-timeout').value),
    is_public: $('m-public').checked,
    paused: $('m-paused').checked,
  };
  $('save-monitor').disabled = true;
  try {
    const saved = editing
      ? await api(`/admin/monitors/${editing.id}`, { method: 'PUT', body })
      : await api('/admin/monitors', { method: 'POST', body });
    await loadMonitors();
    if (saved.type === 'heartbeat' && !editing) {
      editing = monitorsCache.find((m) => m.id === saved.id);
      $('dialog-title').textContent = 'Edit monitor';
      $('delete-monitor').hidden = false;
      renderTypeGrid();
      toast('Monitor created. Copy the heartbeat URL into your bot.');
    } else {
      $('monitor-dialog').close();
      toast(editing ? 'Monitor updated' : 'Monitor created');
    }
  } catch (err) {
    $('monitor-error').textContent = err.message;
  } finally {
    $('save-monitor').disabled = false;
  }
});

$('delete-monitor').addEventListener('click', async () => {
  if (!editing || !confirm(`Delete "${editing.name}" and all of its history?`)) return;
  try {
    await api(`/admin/monitors/${editing.id}`, { method: 'DELETE' });
    $('monitor-dialog').close();
    await loadMonitors();
    toast('Monitor deleted');
  } catch (err) {
    toast(err.message, true);
  }
});

$('settings-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    await api('/admin/settings', {
      method: 'PUT',
      body: { title: $('s-title').value, description: $('s-description').value, webhook_url: $('s-webhook').value },
    });
    toast('Settings saved');
  } catch (err) {
    toast(err.message, true);
  }
});

$('test-webhook').addEventListener('click', async () => {
  try {
    await api('/admin/settings', { method: 'PUT', body: { webhook_url: $('s-webhook').value } });
    await api('/admin/settings/test-webhook', { method: 'POST' });
    toast('Test message sent to Discord');
  } catch (err) {
    toast(err.message, true);
  }
});

$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('login-error').textContent = '';
  try {
    await api('/login', { method: 'POST', body: { password: $('password').value } });
    $('password').value = '';
    await showDashboard();
  } catch (err) {
    $('login-error').textContent = err.message;
  }
});

$('logout').addEventListener('click', async () => {
  await api('/logout', { method: 'POST' }).catch(() => {});
  showLogin();
});

const events = new EventSource('/api/events');
events.addEventListener('update', () => {
  if (!$('dashboard-view').hidden) loadMonitors().catch(() => {});
});

const me = await api('/me');
if (me.authenticated) showDashboard();
else showLogin(me.passwordSet ? undefined : 'Set ADMIN_PASSWORD in your .env file and restart the server to unlock the admin panel.');
