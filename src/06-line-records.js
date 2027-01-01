// Treat each site as a unit. Compare the whole envelope to the old generator
// before changing even one row. An omitted room must stay omitted on reload.
function frostFootprintClear(game, original, cells) {
  const net = game.network, middle = net.plants[1];
  const occupied = new Set([...game.drops, ...net.stops].map(p => p.y * CV + p.x));
  for (const index of cells) {
    const x = index % CV, y = Math.floor(index / CV);
    const v = (x - middle.x) * middle.dir;
    const wet = v >= 6 && v <= 14 && y >= middle.y && y < middle.y + 4 ? mB : 0;
    if (original[y]?.[x] !== game.tile(x, y) || occupied.has(index) ||
        game.discovered.has(index) || game.explored.has(index) ||
        game.placedSolids.has(index) || game.water.at(x, y) !== wet ||
        game.onLadder(x, y) || game.construction.at(x, y) ||
        game.construction.walls.has(index) || net.occupied(x, y) ||
        game.benchAt(x, y) || game.growBedAt(x, y) ||
        (Math.abs(game.x / Y - x - 0.5) < 1 && Math.abs(game.y / Y - y) < 3))
      return false;
  }
  return true;
}

function installLineRecords(net, tiles, game) {
  net.frost = {
    galleries: addFrostGalleries(tiles, net.seed, game),
    basin: addSump(tiles, net.seed, game),
    released: false, array: false, collar: false,
    punched: false, listened: false, returned: false,
    punch: -1, listen: -1,
  };
}

function restoreLineRecords(game, data) {
  const net = game.network;
  if (data.galleries === undefined) {
    installLineRecords(net, game.tiles, game);
    return;
  }
  const record = { galleries: {} };
  for (const key of ["drain", "ore", "sink", "landing"]) {
    if (typeof data.galleries?.[key] !== "boolean") throw Error("Invalid gallery record");
    record.galleries[key] = data.galleries[key];
  }
  for (const key of ["basin", "released", "array", "collar", "punched", "listened", "returned"]) {
    if (typeof data[key] !== "boolean") throw Error("Invalid line record");
    record[key] = data[key];
  }
  for (const [key, duration] of [["punch", 840], ["listen", 384]]) {
    if (!Number.isInteger(data[key]) || data[key] < -1 || data[key] >= duration)
      throw Error("Invalid station timer");
    record[key] = data[key];
  }
  if ((record.returned && !record.punched) || (record.array && !record.released) ||
      (record.released && !net.plants[1].restored))
    throw Error("Inconsistent line record");
  net.frost = record;
}

function lineStationAt(game, x, y) {
  if (game.inMine || !game.network?.frost || y < t + 2260) return;
  const parcel = parcelPosition(game);
  if (x === parcel.x && y === parcel.y) return "parcel";
  const clock = clockPosition(game);
  if (Math.abs(clock.x - x) <= 1 && y >= clock.y - 3 && y < game.network.plants[2].y)
    return "clock";
  const plate = platePosition(game);
  if (Math.abs(plate.x - x) <= 1 && Math.abs(plate.y - y) <= 1) return "plate";
}

function nearLineStation(game) {
  if (game.inMine || !game.network?.frost || game.depth < 2260) return;
  const x = game.x / Y, y = (game.y - uq / 2) / Y;
  const near = (p, width, height) =>
    Math.abs(p.x + 0.5 - x) <= width && Math.abs(p.y + 0.5 - y) <= height;
  // The drawing hangs above the dry ledge. Bosse can collect it on a rung.
  if (near(parcelPosition(game), 2, 1.75)) return "parcel";
  if (!game.grounded) return;
  if (near(clockPosition(game), 5.5, 1.75)) return "clock";
  if (near(platePosition(game), 2.5, 1.75)) return "plate";
}

function stationLabel(game, station) {
  const log = game.network.frost;
  if (station === "clock")
    return log.punch >= 0 ? "Clocking in · 0471" : log.punched ? "Punch again" : "Punch in";
  if (station === "plate")
    return log.listen >= 0 ? "Listening…" : log.listened ? "Listen again" : "Listen";
  if (log.array || game.array) return "Ladder array · Collected";
  if (log.released) return "Collect Ladder array";
  return game.network.plants[1].restored ? "Drain tank · " + Math.ceil(sumpPressure(game) / mB) +
    " buckets left" : "Restore the Coolant lift";
}

function useLineStation(game, station) {
  if (!station || nearLineStation(game) !== station) return "Move closer to the station.";
  const log = game.network.frost;
  if (station === "clock") {
    startPunch(game);
    return "";
  }
  if (station === "plate") {
    startListen(game);
    return "";
  }
  if (!log.released || log.array || game.array) return stationLabel(game, station);
  log.array = true;
  return "";
}

function lineObjective(game) {
  const net = game.network, log = net.frost;
  if (!log) return "";
  const p = net.plants[1], v = (game.x / Y - p.x - 0.5) * p.dir;
  if (game.depth >= 2496 && game.depth < 2504 &&
      Math.abs(game.x / Y - platePosition(game).x) < 9 && !log.listened)
    return "Blind flange · Listen at the end of the pipe";
  if (net.lastSurvey) return "";
  if (p.reached && !log.array && !game.array && v > -6 && v < 24 &&
      game.y / Y >= p.y - 7 && game.y / Y < p.y + 24) {
    if (log.released) return log.basin ? "Ladder array · Above the lower landing" :
      "Ladder array · Upper ledge";
    if (p.restored) return "Coolant lift · " + Math.ceil(sumpPressure(game) / mB) +
      " buckets · " + (log.basin ? "Drill the flashing grate" : "Drain the upper tank");
  }
  const site = frostGallerySites(net.plants).drain;
  if (log.galleries.drain && Math.abs(game.x / Y - site.x) < 17) {
    if (Math.abs(game.y / Y - site.y) < 4) return "DRAIN → · Break the ice or keep drilling";
    if (Math.abs(game.y / Y - site.end) < 3) return "← RETURN · Follow the pipe to Defrost bay";
  }
  return "";
}
