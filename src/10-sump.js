// The meter is plumbed into the upper tank. It keeps reading after the
// latch trips, so a refilled tank and an unlocked parcel can coexist.
function drawSump(ctx, game, left, top, width, height, seconds) {
  const net = game.network, p = net?.plants?.[1], frost = net?.frost;
  if (!p || !frost) return;
  const x = (p.x + 0.5) * Y, y = p.y * Y;
  if (y + 22 * Y < top || y - 7 * Y > top + height ||
      x + 20 * Y < left || x - 20 * Y > left + width) return;
  const { box: b, line, glow } = X(ctx);
  const time = signalMotion.matches ? 0 : seconds;
  const pressure = sumpPressure(game), lamp = frost.released ? "#7affe4" : YE;
  const occupied = (i, j) => {
    const col = p.x + i * p.dir, row = p.y + j;
    return game.tile(col, row) || game.construction.at(col, row) || game.onLadder(col, row);
  };
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(p.dir, 1);
  b(117, -36, 87, 16, BA);
  b(118, -35, 85, 14, "#283a50");
  b(120, -34, 81, 12, BA);
  frostLabel(ctx, p, 160, -31, "TANK " + Math.ceil(pressure / mB) + "/36", pressure ? "#81defc" : "#71ffd1");
  if (frost.basin) {
    // Bolts on either side stay put when the centre breaks open.
    const blink = Math.cos(time * 6) > 0;
    for (const dir of [-1, 1]) {
      const dx = 160 + dir * 12;
      if (!game.tile(p.x + (10 + dir) * p.dir, p.y + 4)) continue;
      b(dx - 5, 61, 10, 7, BA);
      b(dx - 4, 62, 8, 5, "#657582");
      b(dx - 3, 63, 6, 3, blink ? YE : "#c97536");
      if (blink) glow(dx, 63, 12, "#ffa44299");
    }
    if (game.tile(p.x + 10 * p.dir, p.y + 4) === Lq) {
      b(152, 60, 16, 5, BA);
      for (let i = 0; i < 5; i++) b(153 + i * 3, 60, 2, 5, blink ? gg : WV);
      for (const d of [-1, 1]) line(160 + d * 4, 52, 160, 56, YE, 2);
    }
    // A dotted trace through the roof joins an exposed return riser.
    for (let j = 0; j < 17; j++) {
      if (j < 6) {
        if (game.tile(p.x + 3 * p.dir, p.y + j) !== OA) continue;
        for (const dy of [1, 9]) b(47, j * Y + dy, 3, 6, "#66bcf9");
      } else if (!occupied(3, j)) {
        frostDuct(ctx, 48, j * Y, Y, true);
        if (j % 3 === 1) {
          const lit = p.mode && Math.floor(time * 8) % 12 === j - 7;
          b(41, j * Y + 1, 14, 14, BA);
          for (const d of [-1, 1])
            line(48 + 4 * d, j * Y + 6, 48, j * Y + 10, lit ? gg : "#51dbfb", 2);
        }
      }
    }
    for (let i = 3; i <= 14; i++)
      if (!occupied(i, 15)) frostDuct(ctx, i * Y - 8, 249, Y);
    for (let i = 6; i <= 14; i++)
      if (!occupied(i, 16)) frostDuct(ctx, i * Y, 251, 17, true);
    for (let i = 6; i <= 14; i++) {
      if (occupied(i, 17)) continue;
      const col = i * Y;
      b(col - 4, 268, 9, 10, BA);
      b(col - 3, 268, 7, 7, "#8ca6be");
      b(col - 5, 275, 11, 3, "#37506f");
      if (p.mode && frostFront(p) === i - 5)
        glow(col, 281, 27, p.mode === "heat" ? "#ff9031be" : "#48ddffbe");
    }
    // Paint the three dry stair nosings on the banks, away from liquid.
    for (let i = 3; i <= 5; i++) {
      const dy = (13 + i) * Y;
      if (game.tile(p.x + i * p.dir, p.y + 13 + i) === OA) {
        b(i * Y - 8, dy, 16, 4, BA);
        for (let n = -7; n < 8; n += 6) b(i * Y + n, dy, 3, 3, YE);
      }
    }
  }
  ctx.restore();
  const parcel = parcelPosition(game);
  if (game.tile(parcel.x, parcel.y)) return;
  ctx.save();
  ctx.translate(parcel.x * Y, parcel.y * Y);
  if (frost.basin) {
    for (const dx of [2, 12]) {
      b(dx, -32, 2, 32, BA);
      b(dx, -32, 1, 32, "#94b2c1");
    }
  }
  b(-14, -18, 44, 15, BA);
  b(-13, -17, 42, 13, "#314058");
  returnLettering(ctx, 8, -14, frost.array || game.array ? "FILED" : "PARCEL", lamp);
  if (!frost.array && !game.array) {
    glow(8, 7, 25, lamp + "55");
    drawFreightCase(ctx, 0, 0, 0);
    b(3, 13, 10, 3, BA);
    b(4, 13, 8, 2, lamp);
  }
  ctx.restore();
}
