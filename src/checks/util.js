export class CheckError extends Error {}

export function parseHostPort(target, defaultPort) {
  const value = String(target || '').trim().replace(/^[a-z]+:\/\//i, '').replace(/\/.*$/, '');
  if (!value) throw new CheckError('Missing host');
  const ipv6 = value.match(/^\[(.+)\](?::(\d+))?$/);
  if (ipv6) return { host: ipv6[1], port: Number(ipv6[2] || defaultPort) };
  const [host, port] = value.split(':');
  const parsed = Number(port || defaultPort);
  if (!host || !Number.isInteger(parsed) || parsed < 1 || parsed > 65535) throw new CheckError('Invalid host or port');
  return { host, port: parsed };
}

export async function fetchWithTimeout(url, timeoutMs, init = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal, redirect: 'follow' });
  } catch (error) {
    if (error.name === 'AbortError') throw new CheckError(`Timed out after ${timeoutMs}ms`);
    throw new CheckError(error.cause?.code || error.message);
  } finally {
    clearTimeout(timer);
  }
}
