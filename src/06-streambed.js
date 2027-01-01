// Look for a dry bank after the normal outcrops. The outline includes a
// one-cell margin around the vault, the drop, and the eastern passage.
function carveStreambed(tiles, water, net, shift) {
  const leads = new Set(
    net.facilities.rooms.flatMap((room) => room.leads.map((p) => p.y * CV + p.x)),
  );
  const width = CV - 28, first = LA(net.seed ^ 0x136)(width);
  const shafts = new Set([DC, ...$E.map((key) => net.sites[key].relay.x)]);
  // Prefer 37–54 m, then try the higher 28–36 m banks on crowded maps.
  for (let n = 0; n < 27; n++) {
    const y = t + 28 + ((37 - 28 + n) % 27);
    search: for (let offset = 0; offset < width; offset++) {
      const x = 14 + ((first + offset) % width);
      let touched = false;
      for (let dx = -9; dx <= 8; dx++) {
        const col = x + dx,
          roof = dx > 1 ? 3 : dx < -6 || dx === 1 ? 5 : 9,
          floor = Math.abs(dx + 4) <= 1 ? 5 : 1;
        if (shafts.has(col)) continue search;
        for (let row = y - roof; row <= y + floor; row++) {
          const index = row * CV + col;
          if (
            tiles[row][col] !== mA || water.at(col, row) ||
            net.facilities.room(col, row) || leads.has(index)
          ) continue search;
          if (shift && (
            shift.tile(col, row) !== mA || shift.water.at(col, row) ||
            shift.explored.has(index) || shift.discovered.has(index) ||
            shift.placedSolids.has(index) || shift.onLadder(col, row) ||
            shift.network.occupied(col, row) || shift.construction.at(col, row) ||
            shift.benchAt(col, row) || shift.bedAt(col, row) ||
            shift.drops.some((p) => p.x === col && p.y === row) ||
            shift.network.stops.some((p) => p.x === col && p.y === row) ||
            (Math.abs(shift.x / Y - col) < 2 && Math.abs(shift.y / Y - row) < 3)
          )) touched = true;
        }
      }
      // Never reroll an older shift into a neighbouring site.
      if (touched) return;
      const map = shift?.tiles ?? tiles;
      for (let dx = -8; dx <= 0; dx++) {
        const height = dx < -6 ? 4 : dx === -6 || dx === 0 ? 6 : 8;
        for (let h = 1; h <= height; h++) map[y - h][x + dx] = 0;
      }

      // A horizontal cut takes the shell and the lowest gravel. The four
      // suspended cells then settle into the chute under normal gravity.
      const support = x - 4;
      for (let d = 0; d < 4; d++) map[y + d][support] = 0;
      map[y - 1][support] = iE;
      for (let h = 2; h <= 6; h++) map[y - h][support] = h === 4 ? JV : AV;
      // The bank has a foothold for a miner who keeps walking into the
      // falling column. Once clear, the same gravel settles behind them.
      map[y][x - 5] = 0;
      map[y][x - 6] = map[y][x - 3] = mq;
      for (let dx = 6; dx <= 8; dx++) {
        map[y - 1][x - dx] = HA;
        map[y - 2][x - dx] = JV;
      }

      // Five paired cuts, with two double deposits along the seam.
      for (let dx = 1; dx <= 5; dx++) {
        map[y - 1][x + dx] = CA;
        if (dx === 2 || dx === 5) map[y - 2][x + dx] = CA;
      }
      for (let dx = 6; dx <= 7; dx++)
        map[y - 1][x + dx] = map[y - 2][x + dx] = 0;
      return { x, y };
    }
  }
}

function restoreStreambed(game, flag) {
  if (!game.network || flag === true) return;
  if (flag !== undefined) throw Error("Invalid streambed");
  const map = pQ(game.groveSeed, true),
    water = wI(map),
    net = new GM(game.groveSeed, game.collected);
  net.carve(map, water, true, false);
  shallowForks(map, water, net);
  game.network.streambed = carveStreambed(map, water, net, game);
}

function streambedStart() {
  const game = NA.connected(7);
  game.skipIntro();
  const { x, y } = game.network.streambed;
  game.arrive((x + 0.5) * Y, y);
  game.beginOuting();
  game.network.stops.push({ x, y, name: "Dry streambed" });
  game.collected.set(mA, 9);
  game.collected.delete(HA);
  game.career.metMos = true;
  game.niaCalled = true;
  game.career.metNia = true;
  return game;
}
