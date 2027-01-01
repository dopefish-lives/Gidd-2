// Copper corner plates and an enamel cargo stencil distinguish these from
// the upright LIVE-D lockers. One square, even at the edge of a scan.
function drawFreightCase(ctx, x, y, id) {
  const { box: b, line } = X(ctx);
  ctx.save();
  ctx.translate(x, y);
  b(0, 0, 16, 16, "#190f1d");
  b(1, 1, 14, 14, "#974628");
  b(1, 1, 14, 4, "#f18630");
  b(2, 1, 12, 1, "#ffda79");
  b(1, 5, 14, 2, BA);
  for (const dx of [1, 12]) {
    b(dx, 2, 3, 12, "#ff9432");
    b(dx, 3, 1, 9, "#ffc15b");
    for (const dy of [2, 11]) {
      b(dx, dy, 3, 3, "#be5c2c");
      b(dx, dy, 3, 1, YE);
      b(dx + 1, dy + 1, 1, 1, BA);
    }
  }
  b(4, 3, 8, 10, BA);
  b(5, 4, 6, 8, ["#674128", "#9d3226", "#1a5861"][id]);
  if (id === 0) {
    b(6, 4, 1, 8, gg);
    b(9, 4, 1, 8, gg);
    for (let i = 5; i <= 10; i += 2) b(7, i, 2, 1, gg);
  } else if (id === 1) {
    b(6, 7, 4, 4, gg);
    b(7, 6, 2, 1, gg);
    line(8, 6, 10, 4, YE);
    b(7, 8, 1, 2, "#c3442b");
  } else {
    b(6, 5, 1, 6, "#96fff5");
    b(7, 5, 3, 3, "#96fff5");
    b(5, 11, 4, 1, "#96fff5");
  }
  b(5, 13, 6, 1, "#ffc15b");
  ctx.restore();
}

function drawFreightLines(ctx, game, seconds, left, top, width, height) {
  for (const span of game.network.crossings) {
    const { near, far, y, dir, id, depth } = span;
    if ((Math.max(near, far) + 2) * Y < left || (Math.min(near, far) - 1) * Y > left + width ||
        (y - 10) * Y > top + height || (y + depth) * Y < top) continue;
    const seen = (x, row) => game.explored.has(row * game.cols + x);
    if (seen(span.pier, y) || seen(span.pier + span.count - 1, y))
      drawFreightChains(ctx, span);
    // Uncover each lip independently. Looking over the edge exposes the
    // broken machinery, while the case still needs its own discovery.
    for (const lip of [near, far]) {
      const facing = lip === near ? dir : -dir;
      const upper = seen(lip, y - 1) || seen(lip + facing, y);
      const lower = seen(lip + facing, y + 4);
      if (!upper && !lower) continue;
      ctx.save();
      ctx.translate((lip + Number(facing > 0)) * Y, y * Y);
      ctx.scale(facing, 1);
      const time = signalMotion.matches ? 0 : seconds;
      if (upper) drawFreightLip(ctx, id, lip === far, time);
      if (lower && lip === far) drawCargoSpur(ctx, span.opened);
      ctx.restore();
    }
  }
}

// Only the two outside links still carry the steel island. Damaged chains
// hang below the deck, well behind the vent and the accessible landing.
function drawFreightChains(ctx, span) {
  const { box: b, line } = X(ctx), w = span.count * Y;
  ctx.save();
  ctx.translate(span.pier * Y, span.y * Y);
  for (const dir of [-1, 1]) {
    const x = dir === 1 ? w - 7 : 6, end = x + 17 * dir;
    b(end - 9, -160, 19, 6, BA);
    b(end - 7, -159, 15, 3, FV);
    for (const dx of [-5, 5]) b(end + dx, -159, 2, 1, WV);
    line(end - 1, -155, x - 1, 15, BA, 3);
    for (let y = -152; y < (dir === 1 ? 76 : 53); y += 7) {
      const col = x + Math.round((16 - Math.min(16, y)) * dir / 10);
      b(col - 2, y, 5, 6, BA);
      b(col - 1, y, 3, 5, "#63505a");
      b(col - 1, y + 1, 1, 2, "#94818a");
      b(col, y + 1, 1, 3, BA);
      b(col, y + 4, 1, 4, "#847080");
    }
    b(x - 5, 10, 11, 6, BA);
    b(x - 3, 12, 7, 4, FV);
    b(x - 2, 12, 2, 1, WV);
    line(x - 1, 31, x - 1 - dir * 12, 42, BA, 3);
    line(x, 32, x - dir * 12, 42, "#915e43");
  }
  ctx.restore();
}

function drawFreightLip(ctx, id, far, time) {
  const { box: b, line, glow } = X(ctx);
  const mid = ["#764635", "#9c482e", "#425579"][id];
  const edge = ["#cf8952", "#e3843b", "#87b8c5"][id];
  const ink = "#150f20";
  function girder(x, y, endX, endY) {
    line(x, y, endX, endY, ink, 6);
    line(x + 1, y + 1, endX + 1, endY + 1, mid, 4);
    line(x + 1, y + 1, endX + 1, endY + 1, edge);
  }
  // The concrete footing ends at x=0. All the torn steel angles down into
  // the shaft, leaving a clear line at deck height for a player-built span.
  b(-15, -5, 15, 5, ink);
  b(-14, -4, 13, 2, FV);
  b(-11, -32, 6, 29, ink);
  b(-10, -31, 4, 26, mid);
  b(-10, -30, 1, 23, edge);
  b(-16, -17, 16, 14, ink);
  b(-15, -16, 14, 11, "#312334");
  for (let i = 0; i < 10; i++) {
    const w = Math.ceil(i / 2);
    b(-8 - w, -16 + i, 1 + 2 * w, 1, "#ffd269");
  }
  b(-8, -13, 1, 4, ink);
  b(-8, -8, 1, 1, ink);
  const lit = (time + (far ? 0.3 : 0)) % 2 < 1.3;
  b(-14, -34, 12, 4, ink);
  b(-12, -42, 8, 9, ink);
  b(-11, -41, 6, 7, lit ? "#ed632f" : "#822f31");
  b(-10, -40, 4, 5, lit ? "#ffcc58" : "#a3422e");
  b(-10, -40, 1, 4, lit ? gg : YE);
  glow(-8, -37, 22, lit ? "#ff793b80" : "#ff623118");

  const reach = far ? 20 : 37;
  girder(-3, 4, reach, far ? 17 : 28);
  girder(-2, 38, reach - 6, far ? 16 : 25);
  girder(0, 2, 0, 41);
  for (const [x, y] of [[0, 6], [0, 35], [reach - 6, far ? 16 : 25]]) {
    b(x, y, 7, 7, ink);
    b(x + 1, y + 1, 5, 5, FV);
    b(x + 2, y + 2, 2, 2, WV);
  }
  if (far) return;
  if (id === 0) {
    // The hoist has lost its sling. One empty hook still hangs from it.
    for (const r of [10, 8, 6, 3]) XE(ctx, 36, 30, r, r, r === 8 ? edge : r === 3 ? WV : ink);
    for (const x of [27, 44]) {
      b(x, 30, 3, 34, ink);
      b(x + 1, 33, 1, 31, "#a78360");
      line(x, 63, 35, 75, ink, 3);
      line(x + 1, 64, 36, 76, "#a78360");
    }
    b(29, 72, 15, 10, ink);
    b(30, 73, 13, 8, mid);
    for (let i = 0; i < 3; i++) line(30 + i * 4, 78, 33 + i * 4, 73, YE, 2);
    b(34, 82, 4, 8, ink);
    for (const [x, y, x2, y2] of [[35, 83, 35, 87], [35, 87, 30, 91],
         [30, 91, 34, 96], [34, 96, 39, 95], [39, 95, 41, 90]]) {
      line(x, y, x2, y2, ink, 4);
      line(x + 1, y + 1, x2 + 1, y2 + 1, "#b6855e", 2);
    }
  } else if (id === 1) {
    // Ruptured copper main and a red gate valve.
    b(0, 41, 58, 15, ink);
    b(0, 42, 56, 12, "#874029");
    b(0, 44, 56, 5, "#bb5b31");
    b(0, 44, 56, 1, "#fcb463");
    for (const x of [4, 43, 52]) {
      b(x, 38, 6, 21, ink);
      b(x + 1, 40, 4, 16, FV);
      b(x + 1, 41, 4, 3, WV);
    }
    b(21, 53, 7, 17, ink);
    b(23, 55, 3, 13, FV);
    for (const [r, c] of [[12, ink], [10, "#de4529"], [8, ink], [3, FV]])
      XE(ctx, 24, 73, r, r, c);
    for (const dy of [-7, 7]) line(17, 73 + dy, 31, 73 - dy, "#c23f2b", 2);
    b(23, 72, 3, 3, WV);
  } else {
    // A row of porcelain insulators and a twisted, frayed power lead.
    for (let i = 0; i < 72; i++) {
      const drop = Math.floor(39 + i * i / 93);
      b(i, drop, 4, 6, ink);
      b(i, drop + 1, 2, 1, "#8094ad");
    }
    for (let i = 0; i < 5; i++) {
      const x = 7 + 7 * i, y = 41 + Math.floor(x * x / 93);
      line(x, y + 5, x + 3, y - 5, ink, 5);
      line(x + 1, y + 6, x + 4, y - 4, edge, 3);
      b(x + 4, y - 4, 2, 2, "#c2edff");
    }
    for (const dx of [-5, 2, 9]) line(73, 97, 74 + dx, 107 - dx / 3, "#d7814c", 2);
  }
}

function drawCargoSpur(ctx, opened) {
  const { box: b, line, glow } = X(ctx);
  const ink = "#150f20", light = opened ? FV : YE;
  b(1, 36, 6, 50, ink);
  b(2, 38, 2, 46, FV);
  b(0, 62, 18, 4, ink);
  b(0, 80, 18, 4, ink);
  b(1, 81, 16, 1, "#a06644");
  b(4, 65, 14, 16, ink);
  for (let x = 7; x <= 12; x += 5) {
    line(x + 3, 68, x, 72, light, 2);
    line(x, 72, x + 3, 76, light, 2);
  }
  if (!opened) glow(9, 72, 21, "#ff872055");
}
