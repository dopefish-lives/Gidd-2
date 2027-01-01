// Track actual ore cells, not the outline of a two-block cut. A diagonal
// pair separated by dirt must never count as a shared edge.
const seamWindow = Math.round(0.75 / YA);
const seamMinerals = new Set([CA, HA, VV, COAL, IRON, SILVER, rq, yq, Lq, qE]);

function oreFamily(tile) {
  if (tile === DENSE_IRON) return IRON;
  if (tile === DENSE_WOLFRAM || tile === VIOLET_CORE) return yq;
  if (seamMinerals.has(tile)) return tile;
}

function seamRate(base, level) {
  // Apply the motor and career link first. Never slow a faster custom rig.
  return Math.max(base, Math.min(12, base + 2 * level));
}

function seamFace(game, x, rows, hits) {
  const cells = [];
  let ore, hardest = 0;
  for (const y of rows) {
    const id = oreFamily(game.tile(x, y));
    if (!id) continue;
    if (ore && ore !== id) return;
    ore = id;
    cells.push(y);
    hardest = Math.max(hardest, game.hitsAt(x, y));
  }
  // Leave the ordinary paired timing in charge of a tougher neighbour.
  if (!ore || hardest < hits || !Number.isFinite(hits)) return;
  const last = game.seam;
  const joined = last?.ore === ore && cells.some(y => last.cells.some(row =>
    Math.abs(x - last.x) + Math.abs(y - row) === 1));
  return {
    ore, x, cells,
    level: joined ? Math.min(last.level + 1, 3) : 0,
    total: joined ? last.total : 0,
    age: 0,
  };
}

function seamPitch(level = 0) {
  return 1 + level * 0.065;
}
