local FILE, BUCKET = 'build.json', 4040
local build = { rev = 0, objects = {} }
local marked, builders, dirty = nil, {}, false

local function number(v, limit)
  return type(v) == 'number' and v == v and math.abs(v) <= limit
end

local function valid(e)
  return type(e) == 'table' and type(e[1]) == 'string' and #e[1] <= 60 and e[1]:match('^[%w_]+$') ~= nil
    and number(e[2], 16000) and number(e[3], 16000) and number(e[4], 4000) and number(e[5], 361)
end

local function id(v)
  return type(v) == 'string' and #v <= 24 and v:match('^[%w]+$') ~= nil
end

local function origin(o)
  if type(o) ~= 'table' or not (number(o.x, 16000) and number(o.y, 16000) and number(o.z, 4000) and number(o.h, 361)) then return nil end
  return { x = o.x, y = o.y, z = o.z, h = o.h }
end

local function count()
  local n = 0
  for _ in pairs(build.objects) do n = n + 1 end
  return n
end

local function list()
  local out = {}
  for k, e in pairs(build.objects) do out[#out + 1] = { k, e[1], e[2], e[3], e[4], e[5] } end
  return out
end

local function sendAll(target)
  TriggerLatentClientEvent('syncdeck_live:all', target, 500000, { origin = build.origin, objects = list() })
end

local function apply(ops)
  if type(ops) ~= 'table' or #ops > 3000 then return false end
  local total, done = count(), {}
  for _, op in ipairs(ops) do
    local key, e = op[1], op[2]
    if not id(key) then return false end
    if e == nil or e == false then
      if build.objects[key] then
        build.objects[key] = nil
        total = total - 1
        done[#done + 1] = { key, false }
      end
    else
      if not valid(e) then return false end
      if not build.objects[key] then
        if total >= 3000 then return false end
        total = total + 1
      end
      build.objects[key] = { e[1], e[2], e[3], e[4], e[5] }
      done[#done + 1] = { key, build.objects[key] }
    end
  end
  if #done > 0 then
    build.rev = build.rev + 1
    dirty = true
    TriggerLatentClientEvent('syncdeck_live:ops', -1, 500000, done)
  end
  return true
end

local saved = LoadResourceFile(GetCurrentResourceName(), FILE)
if saved then
  local ok, data = pcall(json.decode, saved)
  if ok and type(data) == 'table' and type(data.objects) == 'table' then
    build.origin = origin(data.origin)
    for _, o in ipairs(data.objects) do
      local e = { o[2], o[3], o[4], o[5], o[6] }
      if id(o[1]) and valid(e) then build.objects[o[1]] = e end
    end
    build.rev = 1
  end
end

CreateThread(function()
  while true do
    Wait(3000)
    if dirty then
      dirty = false
      SaveResourceFile(GetCurrentResourceName(), FILE, json.encode({ origin = build.origin, objects = list() }), -1)
    end
  end
end)

local function reply(res, status, data)
  res.writeHead(status, {
    ['Content-Type'] = 'application/json',
    ['Access-Control-Allow-Origin'] = 'https://syncdeck.space',
    ['Access-Control-Allow-Headers'] = 'content-type, x-syncdeck-key',
    ['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS',
    ['Access-Control-Allow-Private-Network'] = 'true'
  })
  res.send(json.encode(data or { ok = true }))
end

local function allowed(req)
  for name, value in pairs(req.headers or {}) do
    if name:lower() == 'x-syncdeck-key' then return value == Config.key end
  end
  return false
end

local function body(req, res, run)
  req.setDataHandler(function(text)
    if #text > 600000 then return reply(res, 413, { error = 'size' }) end
    local ok, data = pcall(json.decode, text)
    if not ok or type(data) ~= 'table' or not run(data) then return reply(res, 400, { error = 'data' }) end
    reply(res, 200, { rev = build.rev })
  end)
end

SetHttpHandler(function(req, res)
  if req.method == 'OPTIONS' then return reply(res, 200) end
  if not allowed(req) then return reply(res, 403, { error = 'key' }) end
  local path = req.path
  if path == '/' then return reply(res, 200, { name = 'syncdeck_live', version = 2, rev = build.rev, count = count() }) end
  if path == '/here' then return reply(res, 200, { here = marked }) end
  local known = path:match('^/state/(%d+)$')
  if known then
    if tonumber(known) == build.rev then return reply(res, 200, { rev = build.rev }) end
    return reply(res, 200, { rev = build.rev, origin = build.origin, objects = list() })
  end
  if path == '/ops' and req.method == 'POST' then
    return body(req, res, function(data)
      build.origin = origin(data.origin) or build.origin
      return apply(data.ops)
    end)
  end
  if path == '/replace' and req.method == 'POST' then
    return body(req, res, function(data)
      local fresh, n = {}, 0
      if type(data.objects) ~= 'table' or #data.objects > 3000 then return false end
      for _, o in ipairs(data.objects) do
        local e = { o[2], o[3], o[4], o[5], o[6] }
        if not id(o[1]) or not valid(e) then return false end
        fresh[o[1]] = e
        n = n + 1
      end
      build = { rev = build.rev + 1, origin = origin(data.origin), objects = fresh }
      dirty = true
      sendAll(-1)
      return true
    end)
  end
  reply(res, 404, { error = 'path' })
end)

local function oneSync()
  return GetConvar('onesync', 'off') ~= 'off'
end

RegisterNetEvent('syncdeck_live:join', function()
  sendAll(source)
end)

RegisterNetEvent('syncdeck_live:edit', function(ops, at)
  if not builders[source] then return end
  if not build.origin then build.origin = origin(at) end
  if not apply(ops) then sendAll(source) end
end)

RegisterNetEvent('syncdeck_live:here', function(x, y, z, h)
  if builders[source] == nil then return end
  marked = origin({ x = x, y = y, z = z, h = h })
end)

local function command(name, run)
  RegisterCommand(name, function(player)
    if player > 0 then run(player) end
  end, not Config.everyone)
end

local function toggle(player)
  builders[player] = not builders[player]
  if Config.private and oneSync() then
    SetRoutingBucketPopulationEnabled(BUCKET, false)
    SetPlayerRoutingBucket(player, builders[player] and BUCKET or 0)
  end
  TriggerClientEvent('syncdeck_live:build', player, builders[player])
end

command('syncdeck_build', toggle)

RegisterNetEvent('syncdeck_live:leave', function()
  if builders[source] then toggle(source) end
end)

command('syncdeck_here', function(player)
  builders[player] = builders[player] or false
  TriggerClientEvent('syncdeck_live:where', player)
end)

command('syncdeck', function(player)
  if build.origin then TriggerClientEvent('syncdeck_live:go', player, build.origin) end
end)

RegisterCommand('syncdeck_clear', function()
  build = { rev = build.rev + 1, objects = {} }
  dirty = true
  sendAll(-1)
end, true)

AddEventHandler('playerDropped', function()
  builders[source] = nil
end)
