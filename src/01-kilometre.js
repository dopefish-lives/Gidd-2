// Keep the old 704 m random stream intact. The same extension is used on import.
function kilometreLayout(seed) {
  const roll = LA(Math.imul(seed + 31, 0x9e3779b1));
  const x = 150 + roll(170);
  return {
    x,
    veins: [
      { x: x - 35 - roll(32), depth: 1062 + roll(24), dense: 0 },
      { x: x + 35 + roll(42), depth: 1120 + roll(40), dense: 0 },
      { x: x - 90 - roll(36), depth: 1210 + roll(32), dense: 2 },
      { x: x + 62 + roll(55), depth: 1265, dense: 3 },
    ],
  };
}
function extendKilometre(tiles, seed) {
  const roll = LA(seed ^ 0x110ac),
    columns = Array.from({ length: CV }, (_, x) => kg(false, x, seed));
  tiles.length = t + 704;
  for (let d = 704; d < 1304; d++) {
    const row = [];
    for (let x = 0; x < CV; x++) {
      const c = columns[x];
      row.push(roll(14) === 0 ? IV : d < c.fault && roll(28) === 0 ? Lq : OA);
    }
    tiles.push(row);
  }
  tiles.push(Array(CV).fill(bV), Array(CV).fill(bV));
  // Sloping faults with splays of ore along their walls.
  for (let n = 0; n < 115; n++) {
    let x = roll(CV),
      d = 704 + roll(270),
      dir = roll(2) ? 1 : -1;
    const length = 32 + roll(80);
    for (let i = 0; i < length; i++) {
      x += dir;
      if (i % 2 === 0 || !roll(4)) d++;
      if (x < 3 || x >= CV - 3 || d >= columns[x].lower - 2) break;
      if (d < columns[x].fault) continue;
      for (let j = 0; j < 3; j++) tiles[t + d + j][x] = 0;
      if (!roll(13)) {
        const ore = [IRON, CA, HA, IRON, CA][roll(5)];
        for (let j = 0; j < 3; j++) tiles[t + d + 3 + j][x] = ore;
        tiles[t + d + 4][x - dir] = ore;
      }
    }
  }
  // The new Rift has wide lava tubes, vents and ore in the exposed basalt.
  for (let n = 0; n < 225; n++) {
    const start = 1 + roll(CV - 10),
      depth = 1000 + roll(294),
      width = 14 + roll(55),
      height = 3 + roll(5);
    for (let i = 0; i < width && start + i < CV - 1; i++) {
      const x = start + i,
        d = depth + Math.round(2 * Math.sin(i / 9));
      if (d - height < columns[x].lower) continue;
      for (let j = 1; j <= height; j++) tiles[t + d - j][x] = 0;
      tiles[t + d][x] = !roll(18) ? PV : OA;
      if (roll(8) === 0) {
        const ore = d > 1040 && roll(2) ? yq : rq;
        for (let j = 0; j < 3; j++) tiles[t + d + 1 + j][x] = ore;
      }
    }
  }
  const { x, veins } = kilometreLayout(seed);
  // A walkable descent. The geographical contact can roll past the survey line.
  for (let dx = -10; dx <= 20; dx++) {
    const floor = 996 + Math.min(4, Math.max(0, Math.floor(dx / 2)));
    for (let j = 988; j < floor; j++) tiles[t + j][x + dx] = 0;
    tiles[t + floor][x + dx] = OA;
    tiles[t + floor + 1][x + dx] = OA;
    tiles[t + 987][x + dx] = OA;
  }
  tiles[t + 1000][x + 15] = tiles[t + 1000][x + 18] = PV;
  for (const v of veins) {
    const row = tiles[t + v.depth];
    for (let i = -8; i <= 9; i++) {
      for (let j = 1; j <= 6; j++) tiles[t + v.depth - j][v.x + i] = 0;
      row[v.x + i] = tiles[t + v.depth + 1][v.x + i] = OA;
    }
    row[v.x - 6] = PV;
    row[v.x + 8] = PV;
    row[v.x - 3] = row[v.x - 2] = yq;
    for (let i = 0; i < v.dense; i++) row[v.x + i] = DENSE_WOLFRAM;
    row[v.x + v.dense] = VIOLET_CORE;
    if (!v.dense) row[v.x + 1] = VIOLET_CORE;
  }
}
function markKilometre(game) {
  if (!game.network || game.network.kilometre || game.depth < 1000) return;
  game.network.kilometre = { x: Math.floor(game.x / Y), y: t + 1000 };
}
function restoreKilometre(game, marker) {
  if (!game.network || marker == null) return;
  if (
    !Number.isInteger(marker.x) ||
    marker.x < 0 ||
    marker.x >= CV ||
    marker.y !== t + 1000
  )
    throw Error("Invalid kilometre survey");
  game.network.kilometre = marker;
}
function coreTargets(game) {
  if (!game.network?.kilometre) return [];
  const sites = [];
  for (const v of kilometreLayout(game.groveSeed).veins) {
    const y = t + v.depth;
    for (let x = v.x + v.dense; x < v.x + (v.dense ? v.dense + 1 : 2); x++)
      if (game.tile(x, y) === VIOLET_CORE)
        sites.push({ x, y, name: "Violet core" });
  }
  return sites;
}
// Compact the two fog-of-war sets above five per cent coverage.
function packSurvey(set, size) {
  if (set.size <= size / 20) return [...set];
  const bytes = new Uint8Array(Math.ceil(size / 8));
  for (const i of set) bytes[i >> 3] |= 1 << (i & 7);
  let raw = "";
  for (let i = 0; i < bytes.length; i += 8192)
    raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return { bits: btoa(raw) };
}
function unpackSurvey(data, size) {
  if (!data || typeof data.bits !== "string") return data;
  const bytes = Math.ceil(size / 8);
  if (data.bits.length !== 4 * Math.ceil(bytes / 3))
    throw Error("Invalid chart");
  const raw = atob(data.bits),
    indices = [];
  if (raw.length !== bytes) throw Error("Invalid chart");
  for (let i = 0; i < size; i++)
    if (raw.charCodeAt(i >> 3) & (1 << (i & 7))) indices.push(i);
  return indices;
}
