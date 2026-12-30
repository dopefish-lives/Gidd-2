function drawFuel(ctx, id) {
  const { box } = X(ctx);
  if (id === CHARCOAL) {
    for (const [x, y] of [
      [4, 2],
      [1, 7],
      [6, 10],
    ]) {
      box(x, y, 10, 5, "#161324");
      box(x + 1, y + 1, 8, 2, "#5a4653");
      box(x + 1, y + 1, 2, 3, "#bb6843");
      box(x + 4, y + 1, 4, 1, "#998189");
      box(x + 1, y + 2, 1, 1, "#ffca74");
    }
    return;
  }
  for (const [x, y] of [
    [5, 1],
    [1, 7],
    [8, 8],
  ]) {
    box(x, y + 2, 7, 4, "#12152a");
    box(x + 1, y, 5, 7, "#12152a");
    box(x + 1, y + 2, 5, 3, "#303a54");
    box(x + 2, y + 1, 3, 2, "#53658a");
    box(x + 1, y + 2, 2, 1, "#b7d3dd");
    box(x + 4, y + 4, 2, 1, "#0a1422");
  }
}

// Coordinates are relative to the rail bed. The terrain pass covers buried parts.
function drawCoalRun(ctx, game, shaft, clock) {
  const { box, line, glow } = X(ctx);
  const { x, y, opened } = shaft;
  if (!shaftSeen(game, shaft)) return;
  ctx.save();
  ctx.translate(x * Y, y * Y);
  const ink = "#130f21",
    timber = "#76422f",
    edge = "#c57a45",
    steel = "#677b91";
  function beam(x1, y1, x2, y2) {
    line(x1, y1, x2, y2, ink, 6);
    line(x1 + 1, y1 + 1, x2 + 1, y2 + 1, timber, 4);
    line(x1 + 1, y1 + 1, x2 + 1, y2 + 1, edge);
  }
  for (const start of [0, 176]) {
    for (let i = 0; i < 96; i += 8) {
      box(start + i, -64, 7, 63, "#211925");
      box(start + i + 1, -62, 1, 60, "#392630");
    }
    for (let i = start + 4; i < start + 96; i += 40) {
      beam(i, -61, i, -6);
      beam(i, -43, i + 14, -59);
      box(i, -24, 6, 3, steel);
      box(i + 2, -23, 1, 1, "#afc5ce");
    }
    beam(start, -64, start + 90, -64);
  }
  // Hoist frame, cable drum and striped counterweight
  beam(98, -6, 122, -92);
  beam(167, -6, 143, -92);
  beam(114, -94, 151, -94);
  beam(108, -46, 157, -46);
  for (const r of [10, 7, 3]) {
    ctx.fillStyle = r === 10 ? ink : r === 7 ? steel : ink;
    ctx.beginPath();
    ctx.arc(136, -80, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const dx of [127, 144]) box(dx, -80, 1, 50, "#ba9866");
  box(123, -35, 26, 18, ink);
  box(125, -33, 22, 13, "#364359");
  for (let i = 0; i < 4; i++)
    line(125 + i * 5, -28, 128 + i * 5, -32, "#ffba43", 2);
  box(128, -24, 16, 2, steel);
  for (let i = 0; i < 272; i += 9) box(i, -4, 6, 4, timber);
  box(0, -6, 272, 4, ink);
  box(0, -6, 272, 1, "#9dabad");
  box(0, -4, 272, 1, "#505263");
  for (const [side, dx] of cartOffsets.entries()) {
    const c = dx * Y,
      empty = opened & (1 << side);
    for (const i of [4, 21]) {
      box(c + i, -12, 7, 6, ink);
      box(c + i + 1, -11, 5, 4, steel);
      box(c + i + 3, -10, 2, 2, ink);
    }
    if (!empty) {
      ctx.save();
      ctx.translate(c + 7, -34);
      drawFuel(ctx, COAL);
      ctx.restore();
      if (!side) drawSeedPacket(c + 13, -36);
    }
    for (let row = 0; row < 14; row++) {
      const inset = Math.floor(row / 3);
      box(c + inset, -26 + row, 32 - 2 * inset, 1, ink);
      box(
        c + inset + 2,
        -26 + row,
        28 - 2 * inset,
        1,
        empty ? "#3b3e50" : "#aa502b",
      );
    }
    box(c, -27, 32, 3, steel);
    box(c, -27, 32, 1, "#b8c5c6");
    box(c + 6, -16, 20, 2, ink);
    for (const i of [6, 23]) box(c + i, -22, 2, 2, "#d1a26a");
    if (!empty) box(c + 12, -22, 8, 4, "#ffe199");
    const lamp = c + (side ? 30 : 0);
    box(lamp, -60, 1, 12, ink);
    box(lamp - 3, -50, 7, 10, ink);
    box(lamp - 2, -48, 5, 6, "#ffab40");
    box(lamp, -48, 2, 5, "#fff4be");
    glow(lamp, -45, 34 + Math.sin(clock * 4 + side) * 2, "#ff991f77");
  }
  function drawSeedPacket(x, y) {
    ctx.save();
    ctx.translate(x, y);
    CB(ctx, dq);
    ctx.restore();
  }
  ctx.restore();
}
