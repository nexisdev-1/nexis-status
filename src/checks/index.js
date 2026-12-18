import { CheckError } from './util.js';
import { checkHttp } from './http.js';
import { checkTcp } from './tcp.js';
import { checkFivem } from './fivem.js';
import { checkMinecraft } from './minecraft.js';

export const MONITOR_TYPES = ['http', 'tcp', 'fivem', 'minecraft', 'heartbeat'];

function checkHeartbeat(monitor) {
  const graceMs = monitor.interval_sec * 1000 * 1.5;
  if (!monitor.last_push) throw new CheckError('No heartbeat received yet');
  const age = Date.now() - monitor.last_push;
  if (age > graceMs) throw new CheckError(`Last heartbeat ${Math.round(age / 1000)}s ago`);
  return { latency: null, message: `Heartbeat ${Math.round(age / 1000)}s ago` };
}

const runners = {
  http: checkHttp,
  tcp: checkTcp,
  fivem: checkFivem,
  minecraft: checkMinecraft,
  heartbeat: checkHeartbeat,
};

export async function runCheck(monitor) {
  const runner = runners[monitor.type];
  if (!runner) return { ok: false, latency: null, message: `Unknown type ${monitor.type}` };
  try {
    const result = await runner(monitor);
    return { ok: true, latency: result.latency ?? null, message: result.message ?? 'OK', meta: result.meta ?? null };
  } catch (error) {
    return { ok: false, latency: null, message: error instanceof CheckError ? error.message : String(error.message || error) };
  }
}
