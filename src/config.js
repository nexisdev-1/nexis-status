import fs from 'node:fs';
import path from 'node:path';

function loadEnvFile() {
  const file = path.resolve('.env');
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
    }
  }
}

loadEnvFile();

export const config = {
  port: Number(process.env.PORT) || 3000,
  adminPassword: process.env.ADMIN_PASSWORD || '',
  dataDir: path.resolve(process.env.DATA_DIR || './data'),
  failThreshold: Number(process.env.FAIL_THRESHOLD) || 3,
  rawRetentionDays: Number(process.env.RAW_RETENTION_DAYS) || 7,
  historyDays: 90,
};

export const credits = Object.freeze({
  name: 'NexisStatus',
  author: 'Nexis',
  tagline: 'Project by Nexis',
  url: 'https://github.com/nexisdev-1/nexis-status',
});
