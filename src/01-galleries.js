// Derive every destination from the same three seeded plants. The drain
// always peels east, including when the first plant faces west.
function frostGallerySites(plants) {
  const [a, b, c] = plants;
  return {
    drain: { x: a.x, y: t + 2052, cap: a.x + 12, end: t + 2098 },
    ore: { x: Math.floor((a.hatch + b.x) / 2), y: a.end },
    sink: { x: Math.floor((b.hatch + c.x) / 2), y: b.end },
    landing: { x: a.x, y: a.y },
  };
}

function addFrostGalleries(tiles, seed, game) {
  const sites = frostGallerySites(refrigerationLayout(seed)), result = {};
  const original = [];
  if (game) {
    extendReturn(original, seed);
    extendRefrigeration(original, seed);
  }
  // Keep the entire footprint, including empty cells and unchanged blocks.
  // Never apply half a fork or clear away a previously installed platform.
  function install(name, carve) {
    const patch = new Map();
    carve((x, y, tile) => patch.set(y * CV + x, tile));
    // Include any adjacent emitter the new rock would bury in this edit.
    const base = game ? original : tiles;
    for (const [index, tile] of patch) {
      if (!tile) continue;
      const x = index % CV, y = Math.floor(index / CV);
      for (let d = 1; d <= 6; d++) {
        if (base[y][x - d] === Bq && !patch.has(index - d)) patch.set(index - d, OA);
        if (d <= 4 && base[y + d][x] === PV && !patch.has(index + d * CV))
          patch.set(index + d * CV, OA);
      }
    }
    result[name] = !game || frostFootprintClear(game, original, patch.keys());
    if (result[name])
      for (const [index, tile] of patch) tiles[Math.floor(index / CV)][index % CV] = tile;
  }

  install("drain", put => {
    const { x, y, cap, end } = sites.drain;
    // Keep the original guarded fluorite at 2,022 m. Open the bore below it.
    for (let row = t + 2023; row < y - 6; row++) {
      if (row >= t + 2027) put(x - 1, row, OA);
      put(x, row, 0);
      put(x + 1, row, OA);
    }
    for (const floor of [y, end]) {
      for (let col = x - 1; col <= cap + 3; col++)
        for (let j = -6; j <= 0; j++) {
          const wall = col === x - 1 || col === cap + 3;
          put(col, floor + j, wall || j === -6 || !j ? OA : 0);
        }
      put(x, floor, FROST_CASING);
    }
    put(x, y - 6, 0);
    for (let row = y; row < end; row++) {
      for (let i = -1; i <= 1; i++) put(cap + i, row, row === y ? ICE : 0);
      if (row < end - 5) {
        put(cap - 2, row, OA);
        const ore = row >= y + 3 && row < y + 9 ? Lq :
          row >= end - 14 && row < end - 8 ? qE : OA;
        put(cap + 2, row, ore);
      }
    }
    // Both paths meet the same breakable collar and drop to the same bay.
    for (let row = end + 1; row < t + 2110; row++) {
      put(x - 1, row, OA);
      put(x, row, 0);
      put(x + 1, row, OA);
    }
  });

  install("ore", put => {
    const { x, y } = sites.ore;
    for (let i = -6; i <= 6; i++)
      for (let j = -14; j <= 0; j++) {
        const roof = j === -14 || (Math.abs(i) === 6 && j <= -6);
        const load = Math.abs(i) <= 2 && (j === -9 || j === -10);
        put(x + i, y + j, roof || !j ? OA : load ? qE : 0);
      }
  });

  install("sink", put => {
    const { x, y } = sites.sink;
    for (let i = -6; i <= 6; i++) {
      const bottom = 9 - Math.max(0, Math.abs(i) - 1) * 2;
      for (let j = -5; j <= 10; j++) {
        let tile = 0;
        if (j >= bottom && j >= 0)
          tile = j === bottom ? (bottom > 6 ? qE : Lq) : OA;
        if (!j) tile = Math.abs(i) <= 4 ? ICE : OA;
        put(x + i, y + j, tile);
      }
    }
  });

  install("landing", put => {
    const { x, y } = sites.landing;
    for (let i = -1; i <= 1; i++)
      for (let j = -2; j <= 1; j++) put(x + i, y + j, j < 0 ? 0 : FROST_CASING);
  });
  return result;
}
