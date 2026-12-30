// The .97 gallery pass reserved a solid two-row floor. Leave the rails and
// their supporting row in place, and use only the untouched dirt underneath.
function addIronSeams(tiles, shafts, seed, shift) {
  for (const { x, y } of shafts) {
    if (y - t < 200) continue;
    const roll = LA(seed ^ Math.imul(x, 7919) ^ y);
    const length = 4 + roll(2);
    for (let dx = 5; dx <= 11; dx++) {
      const col = x + dx,
        row = y + 1;
      const dense = dx >= 10;
      if (!dense && dx >= 5 + length) continue;
      if (tiles[row][col] !== mA) continue;
      if (shift) {
        const index = row * shift.cols + col;
        if (
          shift.discovered.has(index) ||
          shift.explored.has(index) ||
          shift.onLadder(col, row) ||
          shift.water.at(col, row) ||
          shift.network.occupied(col, row) ||
          shift.construction.at(col, row) ||
          shift.network.stops.some((s) => s.x === col && s.y === row) ||
          shift.drops.some((d) => d.x === col && d.y === row)
        )
          continue;
      }
      tiles[row][col] = dense ? DENSE_IRON : IRON;
    }
  }
}
