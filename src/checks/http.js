import { CheckError, fetchWithTimeout } from './util.js';

export async function checkHttp(monitor) {
  let url;
  try {
    url = new URL(monitor.target);
  } catch {
    throw new CheckError('Invalid URL');
  }
  const started = performance.now();
  const res = await fetchWithTimeout(url, monitor.timeout_ms, {
    headers: { 'User-Agent': 'NexisStatus/1.0 (+https://github.com/nexisdev-1/nexis-status)' },
  });
  const latency = Math.round(performance.now() - started);
  res.body?.cancel().catch(() => {});
  if (res.status >= 400) throw new CheckError(`HTTP ${res.status}`);
  return { latency, message: `HTTP ${res.status}` };
}
