// Pick a separate layout stream that reproduces the recorded seed 6 floors
// and final service ladder. All x offsets inside a plant follow its direction.
function refrigerationLayout(seed) {
  const roll = LA(Math.imul(seed ^ 0x983b, 0x9e3779b1));
  let x = secondSign(seed) + 14, dir = x < 240 ? 1 : -1;
  return ["Defrost bay", "Coolant lift", "Personnel storage"].map((name, id) => {
    const y = t + 2136 + 150 * id + roll(9);
    const plant = {
      id, name, x, y, dir,
      caseX: x + dir * (id === 1 ? 17 : 10),
      caseY: y + (id === 1 ? -5 : 3),
      hatch: x + 22 * dir,
      end: id === 2 ? t + 2500 : y + 64,
      reached: false, opened: false, restored: false, mode: null, ticks: 0,
      next: id === 1 ? "cold" : "heat",
    };
    x += dir * (56 + roll(27));
    dir = -dir;
    return plant;
  });
}

// Pipe waypoints are tile centres. The first buried run is only a trace on
// the old map. Machinery inside each plant connects its inlet to its hatch.
function refrigerationPipe(plants) {
  const first = plants[0], y = t + 1998;
  const lines = [
    { x1: first.x - 14, y1: y, x2: first.x, y2: y },
    { x1: first.x, y1: y, x2: first.x, y2: first.y - 2 },
  ];
  for (const p of plants) {
    const next = plants[p.id + 1], x = next?.x ?? p.hatch + 4;
    lines.push({ x1: p.hatch, y1: p.y, x2: p.hatch, y2: p.end - 2 });
    lines.push({ x1: p.hatch, y1: p.end - 2, x2: x, y2: p.end - 2 });
    if (next) lines.push({ x1: x, y1: p.end - 2, x2: x, y2: next.y - 2 });
  }
  return lines;
}

function carveColdCaves(tiles, roll) {
  // Inclined clefts and wider lenses. An ice skin sometimes spans an
  // air pocket in the frozen half, leaving strong banks at both ends.
  for (let i = 0; i < 220; i++) {
    const length = 17 + roll(39), radius = 2 + roll(4);
    const x = 26 + roll(CV - 52), y = t + 2107 + roll(442 - length);
    const slope = (roll(2) ? 1 : -1) / (3 + roll(4));
    for (let j = 0; j < length; j++) {
      const centre = x + Math.floor(j * slope);
      const r = radius + roll(2);
      tiles[y + j].fill(j * 2 < length ? 0 : ICE, centre - r, centre + r + 1);
    }
  }
  for (let i = 0; i < 160; i++) {
    const x = 15 + roll(CV - 30), y = t + 2116 + roll(427);
    const w = 6 + roll(8), h = 4 + roll(5);
    for (let j = -h; j <= h; j++) {
      const r = Math.round(w * Math.sqrt(1 - (j / h) ** 2));
      tiles[y + j].fill(j < 0 ? 0 : ICE, x - r, x + r + 1);
      if (j > 0 && j < h - 1 && i % 2 && r > 3)
        tiles[y + j].fill(0, x - r + 3, x + r - 2);
    }
  }
  // Favor the exposed walls. A seam ends when it reaches another feature.
  for (let y = t + 2105; y < t + 2549; y++) {
    const row = tiles[y];
    for (let x = 1; x < CV - 1; x++) {
      if (row[x] !== OA) continue;
      const exposed = !row[x - 1] || !row[x + 1] || !tiles[y - 1][x] || !tiles[y + 1][x];
      if (roll(exposed ? 9 : 180)) continue;
      const ore = roll(3) ? Lq : qE, length = 3 + roll(8);
      for (let j = 0; j < length && y + j < t + 2552; j++) {
        if (tiles[y + j][x] !== OA) break;
        tiles[y + j][x] = ore;
      }
    }
  }
}

function coldShaft(tiles, x, top, bottom) {
  for (let y = top; y < bottom; y++) {
    const row = tiles[y], rib = (y - top) % 36;
    row[x] = 0;
    for (const dir of [-1, 1]) {
      row[x + 2 * dir] = OA;
      row[x + dir] = rib < 9 ? ICE : rib < 14 ? (dir > 0 ? Lq : qE) : OA;
    }
  }
}

function coldGallery(tiles, plant, next) {
  const { hatch, end } = plant;
  const exit = next ? next.x : hatch + 4;
  const dir = Math.sign(exit - hatch), height = next ? 5 : 9;
  const margin = next ? 2 : 9;
  // A short branch opposite the main line conceals a rich cut below ice.
  for (let dx = -10; dx <= Math.abs(exit - hatch) + margin; dx++) {
    const x = hatch + dx * dir;
    for (let j = -height - 1; j <= 4; j++)
      tiles[end + j][x] = dx === -10 || dx === Math.abs(exit - hatch) + margin ||
        j < -height || j >= 0 ? OA : 0;
    if (dx >= -8 && dx <= -4) {
      tiles[end][x] = ICE;
      tiles[end + 1][x] = ICE;
      tiles[end + 2][x] = dx % 2 ? Lq : qE;
      tiles[end + 3][x] = qE;
    }
  }
  coldShaft(tiles, hatch, plant.y + 1, end - height);
  if (next) coldShaft(tiles, exit, end, next.y - 9);
}

function coldPlant(tiles, p) {
  const { id, x, y, dir } = p;
  for (let i = -5; i <= 26; i++) {
    const col = x + i * dir;
    const height = id === 1 && i >= 5 && i <= 21 ? 12 : 9;
    for (let j = -height - 1; j <= 6; j++)
      tiles[y + j][col] = i === -5 || i === 26 || j < -height || j >= 0 ? OA : 0;
    // The full middle tank is seeded in the water grid, never in the map.
    if (i >= 6 && i <= 14)
      for (let j = 0; j < 4; j++) tiles[y + j][col] = id === 1 ? 0 : ICE;
    if (id === 1 && i >= 15 && i <= 19)
      for (let j = -4; j < 0; j++) tiles[y + j][col] = OA;
    if (id === 2 && (i === 15 || i === 16))
      for (let j = -5; j < 5; j++) tiles[y + j][col] = j < 0 ? ICE : 0;
  }
  tiles[y - 10][x] = 0;
  tiles[p.caseY][p.caseX] = FROST_CASE;
  tiles[y][p.hatch] = RETURN_HATCH;
}

// The .137 generator ends at 2,104 m. Replace only its two bedrock rows.
// Cut chambers before the galleries, so the hatch shafts pierce their floors.
function extendRefrigeration(tiles, seed) {
  const roll = LA(seed ^ 0x1478), plants = refrigerationLayout(seed);
  tiles.length = t + 2104;
  for (let d = 2104; d < 2552; d++) {
    const row = [];
    for (let x = 0; x < CV; x++) row.push(roll(14) ? OA : IV);
    tiles.push(row);
  }
  tiles.push(Array(CV).fill(bV), Array(CV).fill(bV));
  carveColdCaves(tiles, roll);
  for (const plant of plants) coldPlant(tiles, plant);
  // A short plug of ordinary rock continues the original drilled approach.
  const first = plants[0];
  coldShaft(tiles, first.x, t + 2104, first.y - 9);
  for (let d = 2104; d < 2110; d++) tiles[t + d][first.x] = OA;
  for (const plant of plants) coldGallery(tiles, plant, plants[plant.id + 1]);

  // Place arcs last. Six clear cells keep each arc in its side chimney.
  for (let y = t + 2104; y < t + 2552; y++) {
    const row = tiles[y];
    for (let x = 1; x < CV - 7; x++) {
      if (row[x] !== OA || row[x + 1] || roll(12)) continue;
      if (plants.some(p => (y >= p.y - 13 && y <= p.y + 6) ||
          (y >= p.end - 10 && y <= p.end + 4))) continue;
      if (!row[x + 2] && !row[x + 3] && !row[x + 4] && !row[x + 5] && !row[x + 6])
        row[x] = Bq;
    }
  }
}
