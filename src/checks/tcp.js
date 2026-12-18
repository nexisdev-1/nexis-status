import net from 'node:net';
import { CheckError, parseHostPort } from './util.js';

export function tcpConnect(host, port, timeoutMs) {
  return new Promise((resolve, reject) => {
    const started = performance.now();
    const socket = net.connect({ host, port });
    const fail = (message) => {
      socket.destroy();
      reject(new CheckError(message));
    };
    socket.setTimeout(timeoutMs, () => fail(`Timed out after ${timeoutMs}ms`));
    socket.once('error', (error) => fail(error.code || error.message));
    socket.once('connect', () => {
      const latency = Math.round(performance.now() - started);
      socket.end();
      resolve(latency);
    });
  });
}

export async function checkTcp(monitor) {
  const { host, port } = parseHostPort(monitor.target);
  const latency = await tcpConnect(host, port, monitor.timeout_ms);
  return { latency, message: `Port ${port} open` };
}
