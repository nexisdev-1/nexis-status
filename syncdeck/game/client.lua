local wanted, live, rooms = {}, {}, {}
local building, menu, fly, held, turn, finish, snap, ghost, ghostModel = false, false, false, nil, 0.0, 'concrete', 2, nil, nil
local origin, past, last = nil, {}, 0
local STOREY = 3.4
local STRUCTURE = { walls = true, floors = true, roofs = true, stairs = true, fades = true, street = true }
local SMALL = { lamp = true, bollard = true, fence = true }
local HANG = { ceiling = true, ring = true, beam = true }
local OPENING = { door = 'wall_door', door_glass = 'wall_door', garage = 'wall_wide', gate = 'wall_wide' }

local function ui(data) SendNUIMessage(data) end

local function modelOf(id)
  if id:sub(1, 1) == '@' then return id:sub(2) end
  local p = Config.pieces[id]
  return p.a and ('sd_%s_%s'):format(id, finish) or 'sd_' .. id
end

local function pieceOf(model)
  local name = model:match('^sd_(.+)$')
  if not name then return '@' .. model end
  if Config.pieces[name] then return name end
  for _, f in ipairs(Config.finishes) do
    local base = name:match('^(.+)_' .. f .. '$')
    if base and Config.pieces[base] then return base, f end
  end
end

local function enterRoom(entity, at)
  local interior = GetInteriorAtCoords(at.x, at.y, at.z + 0.6)
  if interior == 0 then return true end
  if not IsInteriorReady(interior) then return false end
  local px, py, pz = GetInteriorPosition(interior)
  local _, _, qz, qw = GetInteriorRotation(interior)
  local a = 2.0 * math.atan(qz, qw)
  for _, angle in ipairs({ -a, a }) do
    local dx, dy, dz = at.x - px, at.y - py, at.z + 0.6 - pz
    local x, y = dx * math.cos(angle) - dy * math.sin(angle), dx * math.sin(angle) + dy * math.cos(angle)
    for i = 1, GetInteriorRoomCount(interior) - 1 do
      local ax, ay, az, bx, by, bz = GetInteriorRoomExtents(interior, i)
      if x >= ax and x <= bx and y >= ay and y <= by and dz >= az and dz <= bz then
        ForceRoomForEntity(entity, interior, joaat(GetInteriorRoomName(interior, i)))
        return true
      end
    end
  end
  return true
end

local function remove(key)
  local o = live[key]
  if o and DoesEntityExist(o.entity) then DeleteObject(o.entity) end
  live[key], rooms[key] = nil, nil
end

local function set(key, e)
  if live[key] then remove(key) end
  wanted[key] = e and { model = e[1], hash = joaat(e[1]), at = vector3(e[2] + 0.0, e[3] + 0.0, e[4] + 0.0), turn = e[5] + 0.0 } or nil
end

local function edit(ops, undo)
  if not undo then
    local back = {}
    for _, op in ipairs(ops) do
      local o = wanted[op[1]]
      back[#back + 1] = { op[1], o and { o.model, o.at.x, o.at.y, o.at.z, o.turn } or false }
    end
    past[#past + 1] = back
    if #past > 60 then table.remove(past, 1) end
  end
  for _, op in ipairs(ops) do set(op[1], op[2]) end
  TriggerServerEvent('syncdeck_live:edit', ops, origin)
end

RegisterNetEvent('syncdeck_live:all', function(build)
  local seen = {}
  origin = build.origin
  for _, o in ipairs(build.objects) do
    seen[o[1]] = true
    local w = wanted[o[1]]
    if not w or w.model ~= o[2] or w.at.x ~= o[3] or w.at.y ~= o[4] or w.at.z ~= o[5] or w.turn ~= o[6] then
      set(o[1], { o[2], o[3], o[4], o[5], o[6] })
    end
  end
  for key in pairs(wanted) do
    if not seen[key] then set(key, nil) end
  end
end)

RegisterNetEvent('syncdeck_live:ops', function(ops)
  for _, op in ipairs(ops) do
    local w, e = wanted[op[1]], op[2]
    if not e or not w or w.model ~= e[1] or w.at.x ~= e[2] or w.at.y ~= e[3] or w.at.z ~= e[4] or w.turn ~= e[5] then set(op[1], e or nil) end
  end
end)

CreateThread(function()
  Wait(1000)
  TriggerServerEvent('syncdeck_live:join')
  while true do
    local me, made = GetEntityCoords(PlayerPedId()), 0
    for key, o in pairs(live) do
      if #(me - o.at) > 380.0 then remove(key) end
    end
    for key, o in pairs(wanted) do
      if not live[key] and not o.missing and #(me - o.at) < 340.0 then
        if not IsModelInCdimage(o.hash) then
          o.missing = true
        elseif not HasModelLoaded(o.hash) then
          RequestModel(o.hash)
        else
          local entity = CreateObjectNoOffset(o.hash, o.at.x, o.at.y, o.at.z, false, false, false)
          SetEntityRotation(entity, 0.0, 0.0, o.turn, 2, false)
          FreezeEntityPosition(entity, true)
          SetEntityLodDist(entity, 400)
          live[key] = { entity = entity, at = o.at }
          if not enterRoom(entity, o.at) then rooms[key] = true end
          made = made + 1
          if made >= 60 then break end
        end
      end
    end
    for key in pairs(rooms) do
      if not live[key] or enterRoom(live[key].entity, live[key].at) then rooms[key] = nil end
    end
    Wait(made > 0 and 0 or 100)
  end
end)

local function look()
  local r, from = GetGameplayCamRot(2), GetGameplayCamCoord()
  local pitch, yaw = math.rad(r.x), math.rad(r.z)
  local d = vector3(-math.sin(yaw) * math.cos(pitch), math.cos(yaw) * math.cos(pitch), math.sin(pitch))
  local to = from + d * 26.0
  local probe = StartExpensiveSynchronousShapeTestLosProbe(from.x, from.y, from.z, to.x, to.y, to.z, 1 + 16 + 256, PlayerPedId(), 4)
  local _, hit, at, normal, entity = GetShapeTestResult(probe)
  if hit ~= 1 and hit ~= true then return nil end
  for key, o in pairs(live) do
    if o.entity == entity then return at, normal, key end
  end
  return at, normal, nil
end

local function step(v, s)
  return s > 0 and math.floor(v / s + 0.5) * s or v
end

local function target(at)
  local id = held
  local p = id:sub(1, 1) ~= '@' and Config.pieces[id] or nil
  local big = p and STRUCTURE[p.cat] and not SMALL[id]
  local z, base = at.z, nil
  local h = turn
  if big or HANG[id] or OPENING[id] then
    local far, door = 14.0, 2.6
    for _, o in pairs(wanted) do
      local kind = pieceOf(o.model)
      local q = kind and Config.pieces[kind]
      if q and STRUCTURE[q.cat] then
        local d = #(vector2(o.at.x, o.at.y) - vector2(at.x, at.y))
        local n = o.at.z + math.floor((at.z - o.at.z) / STOREY + 0.5) * STOREY
        if d < far and math.abs(n - at.z) < 1.5 then far, z, base = d, n, o end
        if snap > 0 and OPENING[id] == kind and d < door and at.z - o.at.z > -0.5 and at.z - o.at.z < STOREY then
          return o.at, o.turn
        end
      end
    end
  end
  if HANG[id] then z = z + 3.2 end
  local s = snap == 0 and 0 or snap == 1 and 0.5 or (big and (p.w < 3.0 and p.cat == 'walls' and 1.0 or 2.0) or 0.25)
  local frame = origin and origin.h or math.floor(GetGameplayCamRot(2).z / 5.0 + 0.5) * 5.0
  local from = base and base.at or origin
  if from then
    local cx, cy, a = from.x, from.y, math.rad(frame)
    local dx, dy = at.x - cx, at.y - cy
    local x, y = step(dx * math.cos(a) + dy * math.sin(a), s), step(dy * math.cos(a) - dx * math.sin(a), s)
    return vector3(cx + x * math.cos(a) - y * math.sin(a), cy + x * math.sin(a) + y * math.cos(a), z), (frame + h) % 360.0
  end
  return vector3(at.x, at.y, z), (frame + h) % 360.0
end

local function clearGhost()
  if ghost and DoesEntityExist(ghost) then DeleteObject(ghost) end
  ghost, ghostModel = nil, nil
end

local function showGhost(at, h)
  local name = modelOf(held)
  local hash = joaat(name)
  if ghostModel ~= name then
    clearGhost()
    if not IsModelInCdimage(hash) then
      ui({ note = 'missing' })
      held = nil
      ui({ held = false })
      return
    end
    if not HasModelLoaded(hash) then RequestModel(hash) return end
    ghost = CreateObjectNoOffset(hash, at.x, at.y, at.z, false, false, false)
    SetEntityAlpha(ghost, 170, false)
    SetEntityCollision(ghost, false, false)
    FreezeEntityPosition(ghost, true)
    ghostModel = name
  end
  SetEntityCoordsNoOffset(ghost, at.x, at.y, at.z, false, false, false)
  SetEntityRotation(ghost, 0.0, 0.0, h, 2, false)
  enterRoom(ghost, at)
end

local function openMenu(on)
  if on and not building then return end
  menu = on
  SetNuiFocus(on, on)
  ui({ menu = on })
end

local function pick(id, f)
  held = id
  if f then finish = f end
  ui({ held = id or false, finish = finish })
  if not id then clearGhost() end
end

local function newKey()
  last = last + 1
  return ('g%d%x%d'):format(GetPlayerServerId(PlayerId()), GetGameTimer(), last)
end

local function stopFly()
  local ped = PlayerPedId()
  fly = false
  FreezeEntityPosition(ped, false)
  SetEntityCollision(ped, true, true)
end

local ACTION = {
  menu = function() openMenu(not menu) end,
  erase = function()
    local _, _, key = look()
    if key then edit({ { key, false } }) end
  end,
  copy = function()
    local _, _, key = look()
    if not key then return end
    local id, f = pieceOf(wanted[key].model)
    if id then
      turn = 0.0
      pick(id, f)
    end
  end,
  undo = function()
    local ops = table.remove(past)
    if ops then edit(ops, true) end
  end,
  fly = function()
    if fly then return stopFly() end
    fly = true
    FreezeEntityPosition(PlayerPedId(), true)
    SetEntityCollision(PlayerPedId(), false, false)
  end,
  snap = function()
    snap = (snap + 2) % 3
    ui({ snap = snap })
  end
}

for name, key in pairs({ menu = 'Q', erase = 'X', copy = 'G', undo = 'Z', fly = 'F', snap = 'B' }) do
  RegisterCommand('syncdeck_key_' .. name, function()
    if building and (not menu or name == 'menu') then ACTION[name]() end
  end, false)
  RegisterKeyMapping('syncdeck_key_' .. name, 'SyncDeck: ' .. name, 'keyboard', key)
end

local function flyStep(dt)
  local ped, r = PlayerPedId(), GetGameplayCamRot(2)
  local yaw, pitch, speed = math.rad(r.z), math.rad(r.x), IsDisabledControlPressed(0, 21) and 70.0 or 18.0
  local f = GetDisabledControlNormal(0, 32) - GetDisabledControlNormal(0, 33)
  local s = GetDisabledControlNormal(0, 35) - GetDisabledControlNormal(0, 34)
  local at = GetEntityCoords(ped)
  local x = (-math.sin(yaw) * math.cos(pitch) * f + math.cos(yaw) * s) * speed * dt
  local y = (math.cos(yaw) * math.cos(pitch) * f + math.sin(yaw) * s) * speed * dt
  local z = (math.sin(pitch) * f + (IsDisabledControlPressed(0, 22) and 0.7 or 0.0)) * speed * dt
  SetEntityCoordsNoOffset(ped, at.x + x, at.y + y, at.z + z, true, true, true)
  SetEntityHeading(ped, r.z)
end

RegisterNetEvent('syncdeck_live:build', function(on)
  building = on
  ui({ build = on, snap = snap, finish = finish, lang = Config.lang })
  if not on then
    if menu then openMenu(false) end
    if fly then stopFly() end
    pick(nil)
    SetEntityInvincible(PlayerPedId(), false)
    return
  end
  openMenu(true)
  CreateThread(function()
    local shown = false
    while building do
      local ped = PlayerPedId()
      SetVehicleDensityMultiplierThisFrame(0.0)
      SetRandomVehicleDensityMultiplierThisFrame(0.0)
      SetParkedVehicleDensityMultiplierThisFrame(0.0)
      SetPedDensityMultiplierThisFrame(0.0)
      SetScenarioPedDensityMultiplierThisFrame(0.0, 0.0)
      SetEntityInvincible(ped, true)
      for _, control in ipairs({ 14, 15, 16, 17, 20, 23, 24, 25, 29, 37, 44, 45, 47, 73, 80, 140, 141, 142, 257, 263, 264 }) do
        DisableControlAction(0, control, true)
      end
      if fly then
        for _, control in ipairs({ 21, 22, 32, 33, 34, 35 }) do DisableControlAction(0, control, true) end
        flyStep(GetFrameTime())
      end
      local at, _, key = nil, nil, nil
      if not menu then at, _, key = look() end
      if held and at then
        local place, h = target(at)
        showGhost(place, h)
        if IsDisabledControlJustPressed(0, 14) then turn = (turn + (IsControlPressed(0, 21) and 15.0 or 90.0)) % 360.0 end
        if IsDisabledControlJustPressed(0, 15) then turn = (turn - (IsControlPressed(0, 21) and 15.0 or 90.0)) % 360.0 end
        if IsDisabledControlJustPressed(0, 24) and held and ghost then
          if not origin then origin = { x = place.x, y = place.y, z = place.z, h = (h - turn) % 360.0 } end
          edit({ { newKey(), { modelOf(held), place.x, place.y, place.z, h } } })
        end
      elseif ghost then
        clearGhost()
      end
      if IsDisabledControlJustPressed(0, 25) and not menu then pick(nil) end
      local seen = key and wanted[key] and wanted[key].model or false
      if seen ~= shown then
        shown = seen
        ui({ aim = seen })
      end
      Wait(0)
    end
    clearGhost()
  end)
end)

CreateThread(function()
  while true do
    if building then
      for _, v in ipairs(GetGamePool('CVehicle')) do
        if not IsPedAPlayer(GetPedInVehicleSeat(v, -1)) and not IsEntityAMissionEntity(v) then
          SetEntityAsMissionEntity(v, true, true)
          DeleteEntity(v)
        end
      end
      for _, p in ipairs(GetGamePool('CPed')) do
        if not IsPedAPlayer(p) and not IsEntityAMissionEntity(p) then
          SetEntityAsMissionEntity(p, true, true)
          DeleteEntity(p)
        end
      end
    end
    Wait(1500)
  end
end)

RegisterNUICallback('pick', function(data, done)
  done({})
  local id = data.id
  if type(id) ~= 'string' or not (Config.pieces[id] or id:match('^@[a-z0-9_]+$')) then return end
  pick(id, data.finish)
  turn = 0.0
  openMenu(false)
end)

RegisterNUICallback('finish', function(data, done)
  done({})
  finish = data.finish
end)

RegisterNUICallback('close', function(_, done)
  done({})
  openMenu(false)
end)

RegisterNUICallback('leave', function(_, done)
  done({})
  openMenu(false)
  TriggerServerEvent('syncdeck_live:leave')
end)

RegisterNetEvent('syncdeck_live:where', function()
  local ped = PlayerPedId()
  local at = GetEntityCoords(ped)
  TriggerServerEvent('syncdeck_live:here', at.x, at.y, at.z - GetEntityHeightAboveGround(ped), GetEntityHeading(ped))
end)

RegisterNetEvent('syncdeck_live:go', function(o)
  SetEntityCoords(PlayerPedId(), o.x + 0.0, o.y + 0.0, o.z + 1.0, false, false, false, false)
end)

AddEventHandler('onResourceStop', function(name)
  if name ~= GetCurrentResourceName() then return end
  clearGhost()
  if fly then stopFly() end
  if menu then SetNuiFocus(false, false) end
  for key in pairs(live) do remove(key) end
end)
