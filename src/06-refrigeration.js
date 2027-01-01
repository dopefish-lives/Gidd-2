// Sites, case positions, and shaft geometry are derived from the world seed.
// Only the changing parts belong in a shift file.
function installRefrigeration(net, water) {
  net.plants = refrigerationLayout(net.seed);
  const p = net.plants[1];
  for (let v = 6; v <= 14; v++)
    for (let y = p.y; y < p.y + 4; y++)
      water.cells[y * water.width + p.x + p.dir * v] = mB;
}

function refrigerationSnapshot(net) {
  return {
    ...net.frost,
    survey: net.lastSurvey,
    plants: net.plants.map(({ id, reached, opened, restored, mode, ticks, next }) =>
      ({ id, reached, opened, restored, mode, ticks, next })),
  };
}

function restoreRefrigeration(game, data, upgrade) {
  const net = game.network;
  if (!net) return;
  if (upgrade) {
    if (data !== undefined) throw Error("Refrigeration below an old seal");
    installRefrigeration(net, game.water);
    installLineRecords(net, game.tiles, game);
    return;
  }
  if (!Array.isArray(data?.plants) || data.plants.length !== 3)
    throw Error("Invalid refrigeration line");
  net.plants = refrigerationLayout(net.seed);
  for (const p of net.plants) {
    const r = data.plants[p.id];
    if (!r || r.id !== p.id ||
        [r.reached, r.opened, r.restored].some(value => typeof value !== "boolean") ||
        ![null, "heat", "cold"].includes(r.mode) || !["heat", "cold"].includes(r.next) ||
        r.mode === r.next || !Number.isInteger(r.ticks) || r.ticks < 0 ||
        r.ticks >= 720 || (!r.mode && r.ticks !== 0) ||
        r.opened === (game.tile(p.caseX, p.caseY) === FROST_CASE))
      throw Error("Invalid refrigeration plant");
    const { reached, opened, restored, mode, ticks, next } = r;
    Object.assign(p, { reached, opened, restored, mode, ticks, next });
  }
  restoreLineRecords(game, data);
  const marker = data.survey;
  if (marker === undefined) return;
  if (!net.second || !Number.isInteger(marker?.x) || marker.x < 0 ||
      marker.x >= game.cols || marker.y !== t + 2500)
    throw Error("Invalid final survey");
  net.lastSurvey = { x: marker.x, y: marker.y };
}

// The three refrigerated cases reuse the existing freight loads in a different order.
function frostLoad(plant) {
  return freightLoads[[1, 0, 2][plant.id]];
}

function openFrostCase(game, x, y) {
  const plant = game.network?.plants.find(p => p.caseX === x && p.caseY === y);
  if (!plant || plant.opened) return;
  plant.opened = true;
  const { item, amount } = frostLoad(plant);
  const overflow = amount - game.collected.add(item, amount);
  if (overflow) game.drops.push({ id: item, count: overflow, x, y });
  game.events.push({ type: "frostCase", plant, overflow });
}

function wheelLabel(p) {
  const action = p.next === "heat" ? "Heat" : "Freeze";
  if (!p.mode) return action + " · " + p.name;
  const seconds = ((720 - p.ticks) / 120).toFixed(1);
  return (p.mode === "heat" ? "Heating" : "Freezing") + " · " +
    seconds + " s · Reverse";
}

function refrigerationGoal(game) {
  const net = game.network;
  if (!net?.second || game.depth < 1996) return "";
  const local = lineObjective(game);
  if (local || net.lastSurvey) return local;
  const p = net.plants.find(room => game.y / Y >= room.y - 12 && game.y / Y <= room.y + 4 &&
    (game.x / Y - room.x - 0.5) * room.dir >= -4.5 &&
    (game.x / Y - room.x - 0.5) * room.dir <= 25.5);
  if (!p) {
    const first = net.plants[0];
    if (game.depth === 2000 && first) {
      const step = first.x - Math.floor(game.x / Y);
      return step ? "Coolant pipe · " + Math.abs(step) + " m " + (step > 0 ? "east →" : "west ←")
        : "Coolant pipe · Hold S to drill down";
    }
    return "Lower Norrsken · Follow the pipe to 2,500 m";
  }
  if (p.mode) return p.name + " · " + (p.mode === "heat" ? "Heating" : "Freezing") +
    " · " + Math.floor(p.ticks * 100 / 720) + "%";
  if (!p.restored) return p.name + " · Run the compressor to call the lift";
  if (game.tile(p.hatch, p.y) === RETURN_HATCH)
    return "Service hatch · " + (p.dir > 0 ? "East →" : "West ←") + " · Hold S on stripes";
  return "Follow the pipe · " + (p.id < 2 ? net.plants[p.id + 1].name : "2,500 m");
}
