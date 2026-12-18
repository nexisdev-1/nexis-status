import { CheckError, fetchWithTimeout, parseHostPort } from './util.js';

const stripColors = (text) => String(text || '').replace(/\^[0-9]/g, '').trim();

export async function checkFivem(monitor) {
  const { host, port } = parseHostPort(monitor.target, 30120);
  const base = `http://${host.includes(':') ? `[${host}]` : host}:${port}`;
  const started = performance.now();
  const infoRes = await fetchWithTimeout(`${base}/info.json`, monitor.timeout_ms);
  const latency = Math.round(performance.now() - started);
  if (!infoRes.ok) throw new CheckError(`FXServer responded ${infoRes.status}`);

  const info = await infoRes.json().catch(() => {
    throw new CheckError('Invalid info.json response');
  });

  let players = null;
  try {
    const playersRes = await fetchWithTimeout(`${base}/players.json`, monitor.timeout_ms);
    if (playersRes.ok) players = (await playersRes.json()).length;
  } catch {
    players = null;
  }

  const vars = info.vars || {};
  const maxPlayers = Number(vars.sv_maxClients) || null;
  return {
    latency,
    message: players != null ? `${players}/${maxPlayers ?? '?'} players` : 'Online',
    meta: {
      players,
      maxPlayers,
      hostname: stripColors(vars.sv_projectName || vars.sv_hostname) || null,
      version: info.server || null,
      resources: Array.isArray(info.resources) ? info.resources.length : null,
    },
  };
}
