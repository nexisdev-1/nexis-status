<div align="center">

<img src="public/logo.svg" width="72" height="72" alt="NexisStatus logo">

# NexisStatus

**A lightweight, self-hosted status page for Discord bots, game servers and websites.**

Built-in checks for FiveM and Minecraft, heartbeat monitoring for Discord bots, 90-day uptime history and Discord alerts. One SQLite file, one command to run.

[![License: MIT](https://img.shields.io/badge/license-MIT-1ea7ff.svg)](LICENSE)
![Node](https://img.shields.io/badge/node-%3E%3D18.17-22c55e.svg)
![Docker](https://img.shields.io/badge/docker-ready-1ea7ff.svg)

**Project by Nexis**

</div>

---

## Features

- **Monitor types**
  - **Website (HTTP/HTTPS)**: up when the URL answers with a status below 400, including response time.
  - **TCP port**: up when the port accepts a connection. Works for any server.
  - **FiveM**: reads player count, slots and server name straight from FXServer.
  - **Minecraft**: native Server List Ping. Shows players, version and MOTD.
  - **Discord bot (heartbeat)**: your bot pings a secret URL; if the pings stop, the bot is marked down.
- **Public status page**
  - 90-day uptime bars per service, with daily uptime and average latency on hover.
  - 24-hour, 30-day and 90-day uptime percentages.
  - Live response-time graph.
  - Overall banner: operational, partial outage or major outage.
  - Updates live in the browser, no refresh needed.
- **Discord alerts**: an embed when a service goes down and when it recovers, with the total downtime. A service counts as down only after 3 failed checks in a row, so a single network hiccup won't spam your channel.
- **Admin panel**: add, edit, pause and hide monitors, trigger a check on demand, and set the page title and webhook. Protected by a password.
- **Status badges**: SVG badges for your README or website.
- **Lightweight**: Node.js, Express and one SQLite file. No external database, no build step.

## Requirements

Pick one:

- **Docker** with Docker Compose (recommended), or
- **Node.js 18.17 or newer** (Node 20 LTS recommended).

## Installation

### Option 1: Docker (recommended)

```bash
git clone https://github.com/nexisdev-1/nexis-status.git
cd nexis-status
cp .env.example .env
```

Open `.env` and set a strong admin password:

```env
ADMIN_PASSWORD=your-strong-password
```

Start it:

```bash
docker compose up -d
```

Open **http://your-server-ip:3000** for the status page and **http://your-server-ip:3000/admin** for the admin panel.

All data is stored in the `./data` folder, so it survives updates and restarts.

### Option 2: Node.js

```bash
git clone https://github.com/nexisdev-1/nexis-status.git
cd nexis-status
npm install
cp .env.example .env
```

Set `ADMIN_PASSWORD` in `.env`, then start it:

```bash
npm start
```

To keep it running after you close the terminal, use [PM2](https://pm2.keymetrics.io/):

```bash
npm install -g pm2
pm2 start src/index.js --name nexis-status
pm2 save
pm2 startup
```

> **Windows:** if `npm install` fails while building `better-sqlite3`, use Node.js 20 LTS (prebuilt binaries are available for it) or run the project with Docker.

## Configuration

All settings are environment variables. Put them in `.env`:

| Variable | Default | Description |
| --- | --- | --- |
| `ADMIN_PASSWORD` | *(empty)* | Password for `/admin`. The admin panel stays locked until this is set. |
| `PORT` | `3000` | Port the web server listens on. |
| `DATA_DIR` | `./data` | Folder for the SQLite database. |
| `FAIL_THRESHOLD` | `3` | Failed checks in a row before a service is marked down and an alert is sent. |
| `RAW_RETENTION_DAYS` | `7` | How long individual check results are kept. Daily uptime is kept for 90 days. |
| `TRUST_PROXY` | `false` | Set to `true` when running behind Nginx, Caddy or Cloudflare. |

The page title, description and Discord webhook are set from the admin panel.

## Adding monitors

1. Open `/admin` and sign in.
2. Click **Add monitor** and pick a type.
3. Fill in the target:

| Type | Target example | Notes |
| --- | --- | --- |
| Website | `https://example.com` | Any URL. Redirects are followed. |
| TCP Port | `45.83.104.12:25501` | Host and port. |
| FiveM | `185.217.0.44:30120` | Port defaults to `30120`. |
| Minecraft | `play.example.com:25565` | Port defaults to `25565`. |
| Discord Bot | *(none)* | Copy the generated heartbeat URL into your bot. |

The check interval can be set from 10 seconds to 1 hour. 60 seconds is a good default.

## Monitoring a Discord bot

Create a **Discord Bot** monitor. After saving, the admin panel shows a heartbeat URL like this:

```
https://status.example.com/api/push/3f9c1e...
```

Make your bot call that URL at least once per check interval. If the calls stop, for example because the bot crashed or lost its connection, it is marked down and you get an alert.

**discord.js (v14)**

```js
const HEARTBEAT_URL = process.env.HEARTBEAT_URL;

client.once('ready', () => {
  setInterval(() => fetch(HEARTBEAT_URL).catch(() => {}), 30_000);
});
```

**discord.py**

```py
import os, aiohttp
from discord.ext import tasks

HEARTBEAT_URL = os.environ["HEARTBEAT_URL"]

@tasks.loop(seconds=30)
async def heartbeat():
    async with aiohttp.ClientSession() as session:
        try:
            await session.get(HEARTBEAT_URL)
        except aiohttp.ClientError:
            pass

@bot.event
async def on_ready():
    if not heartbeat.is_running():
        heartbeat.start()
```

Keep the heartbeat URL private: anyone who has it can report your bot as online.

## Discord alerts

1. In Discord, open **Server Settings → Integrations → Webhooks → New Webhook**, pick a channel and copy the URL.
2. Paste it in the admin panel under **Settings → Discord webhook URL**.
3. Click **Send test** to make sure it works.

## Status badges

Every public monitor has an SVG badge. Find the monitor ID in the admin panel (it's in the API responses), then:

```md
![status](https://status.example.com/api/badge/1.svg)
![uptime](https://status.example.com/api/badge/1.svg?type=uptime)
```

## Running behind a domain (Nginx)

```nginx
server {
    server_name status.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Connection '';
        proxy_buffering off;
        proxy_read_timeout 1h;
    }
}
```

`proxy_buffering off` keeps live updates working. Add HTTPS with `certbot --nginx -d status.example.com`, and set `TRUST_PROXY=true` in `.env`.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/status` | Public status, uptime and history for every public monitor. |
| `GET` | `/api/events` | Server-Sent Events stream of check results. |
| `GET` / `POST` | `/api/push/:token` | Heartbeat endpoint for bots. |
| `GET` | `/api/badge/:id.svg` | Status badge. Add `?type=uptime` for a 30-day uptime badge. |

## Updating

**Docker**

```bash
git pull
docker compose up -d --build
```

**Node.js**

```bash
git pull
npm install
pm2 restart nexis-status
```

Your data in `./data` is kept.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| Admin panel says the password is not set | Set `ADMIN_PASSWORD` in `.env` and restart. |
| FiveM monitor is always down | Make sure the FXServer HTTP port (`30120` by default) is reachable from the machine running NexisStatus, and that `/info.json` is not blocked by a firewall or proxy. |
| Minecraft monitor times out | Check the port, and that `enable-status=true` is set in `server.properties`. |
| Live updates don't work behind Nginx | Add `proxy_buffering off;` to the location block. |
| Bot shows "No heartbeat received yet" | The bot hasn't called its heartbeat URL yet. Check the URL and that the bot can reach your status server. |

## Project structure

```
src/
  index.js        Web server entry point
  config.js       Environment configuration
  db.js           SQLite schema and queries
  scheduler.js    Runs checks and tracks up/down state
  notify.js       Discord webhook alerts
  auth.js         Admin session handling
  routes.js       REST API, SSE and badges
  checks/         HTTP, TCP, FiveM, Minecraft and heartbeat checks
public/
  index.html      Public status page
  admin.html      Admin panel
```

## License

[MIT](LICENSE) © Nexis

<div align="center">

**NexisStatus · Project by Nexis**

</div>
