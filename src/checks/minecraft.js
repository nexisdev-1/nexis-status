import net from 'node:net';
import { CheckError, parseHostPort } from './util.js';

function varInt(value) {
  const bytes = [];
  let v = value >>> 0;
  do {
    let byte = v & 0x7f;
    v >>>= 7;
    if (v !== 0) byte |= 0x80;
    bytes.push(byte);
  } while (v !== 0);
  return Buffer.from(bytes);
}

function readVarInt(buffer, offset) {
  let result = 0;
  let shift = 0;
  let pos = offset;
  while (true) {
    if (pos >= buffer.length) return null;
    const byte = buffer[pos++];
    result |= (byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return { value: result, size: pos - offset };
    shift += 7;
    if (shift > 35) throw new CheckError('Malformed VarInt');
  }
}

function packet(id, payload) {
  const body = Buffer.concat([varInt(id), payload]);
  return Buffer.concat([varInt(body.length), body]);
}

function flattenMotd(description) {
  if (!description) return '';
  if (typeof description === 'string') return description;
  const own = description.text || '';
  const extra = Array.isArray(description.extra) ? description.extra.map(flattenMotd).join('') : '';
  return own + extra;
}

export function checkMinecraft(monitor) {
  const { host, port } = parseHostPort(monitor.target, 25565);

  return new Promise((resolve, reject) => {
    const started = performance.now();
    const socket = net.connect({ host, port });
    let data = Buffer.alloc(0);
    let latency = null;

    const fail = (message) => {
      socket.destroy();
      reject(new CheckError(message));
    };

    socket.setTimeout(monitor.timeout_ms, () => fail(`Timed out after ${monitor.timeout_ms}ms`));
    socket.once('error', (error) => fail(error.code || error.message));

    socket.once('connect', () => {
      latency = Math.round(performance.now() - started);
      const hostBuf = Buffer.from(host, 'utf8');
      const portBuf = Buffer.alloc(2);
      portBuf.writeUInt16BE(port);
      const handshake = packet(0x00, Buffer.concat([varInt(-1), varInt(hostBuf.length), hostBuf, portBuf, varInt(1)]));
      socket.write(Buffer.concat([handshake, packet(0x00, Buffer.alloc(0))]));
    });

    socket.on('data', (chunk) => {
      data = Buffer.concat([data, chunk]);
      try {
        const length = readVarInt(data, 0);
        if (!length || data.length < length.size + length.value) return;
        const id = readVarInt(data, length.size);
        const strLen = readVarInt(data, length.size + id.size);
        const start = length.size + id.size + strLen.size;
        const status = JSON.parse(data.subarray(start, start + strLen.value).toString('utf8'));
        socket.end();
        const players = status.players?.online ?? null;
        const maxPlayers = status.players?.max ?? null;
        resolve({
          latency,
          message: players != null ? `${players}/${maxPlayers} players` : 'Online',
          meta: {
            players,
            maxPlayers,
            version: status.version?.name || null,
            motd: flattenMotd(status.description).replace(/§./g, '').trim() || null,
          },
        });
      } catch (error) {
        fail(error instanceof CheckError ? error.message : 'Invalid status response');
      }
    });
  });
}
