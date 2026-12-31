// The physical sign and the player's first crossing are independent.
function secondSign(seed) {
  return 100 + ((Math.imul(seed ^ 0x27da6371, 0x85ebca6b) >>> 0) % 280);
}

// Four short steps from the last service ladder down to the survey floor.
// The passage beyond it is eight tiles wide, with the arc below the walk.
function carveSecondLanding(tiles, x) {
  for (let dx = -19; dx <= 20; dx++) {
    const floor = 1996 + Gq(Math.floor((dx + 17) / 4), 0, 4);
    const passage = dx >= 6 && dx <= 13;
    for (let d = 1985; d <= 2001; d++)
      tiles[t + d][x + dx] =
        d === 1985 || dx === -19 || dx === 20 || d >= floor ? OA : 0;
    if (passage || dx === 5 || dx === 14)
      for (let d = 2000; d <= 2028; d++)
        tiles[t + d][x + dx] = passage && d < 2027 ? 0 : OA;
    // A fresh floor can cover a vent that had four clear rows before.
    for (let d = 2002; d <= 2005; d++)
      if (tiles[t + d][x + dx] === PV) tiles[t + d][x + dx] = OA;
  }
  // The new west wall also closes any old fissure immediately beside it.
  for (let d = 2002; d <= 2028; d++) {
    const row = tiles[t + d];
    for (let dx = 2; dx <= 4; dx++)
      if (row[x + dx] === Bq) row[x + dx] = OA;
  }
  for (let d = 2020; d < 2027; d++) {
    tiles[t + d][x + 5] = Lq;
    tiles[t + d][x + 14] = qE;
  }
  tiles[t + 2023][x + 5] = Bq;
}

// Carve the two legs of each sloping lava tube, with a short turn at
// the elbow. In the colder rock the fissures instead run upright.
function carveReturnCaves(tiles, cold, roll) {
  for (let n = 0; n < 128; n++) {
    const first = 50 + roll(44);
    let dir = roll(2) ? 1 : -1;
    let x = 1 + roll(CV - 2 - first) + (dir < 0 ? first : 0);
    let d = 1316 + roll(671);
    for (const length of [first, 26 + roll(first)]) {
      let height = 4 + roll(7);
      for (let i = 0; i < length; i++, x += dir) {
        if (x < 1 || x >= CV - 1 || d >= cold[x]) break;
        if (!roll(6)) height = Gq(height + roll(3) - 1, 4, 10);
        for (let j = 0; j < height; j++) tiles[t + d - j][x] = 0;
        if (!roll(4)) d++;
      }
      dir = -dir;
      x += dir;
      d += 2;
    }
  }
  for (let n = 0; n < 90; n++) {
    let x = 7 + roll(CV - 14);
    const start = 2000 + roll(83);
    const length = 14 + roll(29);
    let radius = 2 + roll(5);
    for (let i = 0; i < length && start + i < 2102; i++) {
      if (!roll(4)) x = Gq(x + roll(3) - 1, 7, CV - 8);
      if (!roll(5)) radius = Gq(radius + roll(3) - 1, 2, 6);
      for (let col = x - radius; col <= x + radius; col++)
        if (start + i >= cold[col]) tiles[t + start + i][col] = 0;
    }
  }
}

function seedReturnSeams(tiles, cold, roll) {
  for (let d = 1306; d < 2104; d++) {
    const y = t + d, row = tiles[y];
    for (let x = 1; x < CV - 1; x++) {
      if (row[x] !== OA) continue;
      const upright = d >= cold[x];
      if (upright) {
        if (!row[x + 1] && !row[x + 2] && !row[x + 3] && !roll(13)) {
          row[x] = Bq;
          continue;
        }
      } else if (!tiles[y - 1][x] && !tiles[y - 2][x] &&
                 !tiles[y - 3][x] && !tiles[y - 4][x] && !roll(24)) {
        row[x] = PV;
        continue;
      }
      const exposed = !row[x - 1] || !row[x + 1] ||
        !tiles[y - 1][x] || !tiles[y + 1][x];
      if (roll(exposed ? 14 : 240)) continue;
      const length = 2 + roll(5);
      const ore = upright ? (roll(3) ? Lq : qE) : (roll(5) ? rq : yq);
      for (let i = 0; i < length; i++) {
        const col = upright ? x : x + i, depth = upright ? d + i : d;
        if (col >= CV - 1 || (depth >= cold[col]) !== upright ||
            tiles[t + depth][col] !== OA) break;
        tiles[t + depth][col] = ore === yq && !roll(12) ? DENSE_WOLFRAM : ore;
      }
    }
  }
}

// Shared by new worlds and imports. Leave the first kilometre and every
// modified tile above the previous two bedrock rows untouched.
function extendReturn(tiles, seed) {
  const roll = LA(seed ^ 0x135d);
  const cold = Array.from({ length: CV }, (_, x) => kg(false, x, seed).cold);
  tiles.length = t + 1304;
  for (let d = 1304; d < 2104; d++) {
    const row = [];
    for (let x = 0; x < CV; x++) row.push(roll(14) ? OA : IV);
    tiles.push(row);
  }
  tiles.push(Array(CV).fill(bV), Array(CV).fill(bV));
  carveReturnCaves(tiles, cold, roll);
  seedReturnSeams(tiles, cold, roll);
  carveSecondLanding(tiles, secondSign(seed));
  carveReturnWorks(tiles, seed);
}
