function drawFrostCasing(ctx, x, y) {
  const b = X(ctx).box;
  b(x, y, 16, 16, BA);
  b(x + 1, y + 1, 14, 14, "#597994");
  b(x + 1, y + 1, 14, 2, "#c8edfe");
  b(x + 1, y + 13, 14, 2, "#2a415b");
  b(x, y + 5, 16, 6, "#13263c");
  for (const i of [1, 9]) {
    for (let j = 0; j < 4; j++) b(x + i + 3 - j, y + 6 + j, 4, 1, "#ecac47");
    for (const j of [3, 11]) {
      b(x + i + 2, y + j, 2, 2, "#203347");
      b(x + i + 2, y + j, 1, 1, "#dcffff");
    }
  }
}

function drawFrostGalleries(ctx, game, left, top, width, height, seconds) {
  const installed = game.network.frost?.galleries;
  if (!installed) return;
  const { drain, ore, sink } = frostGallerySites(game.network.plants);
  const { box: b, line, glow } = X(ctx);
  const tick = signalMotion.matches ? 1 : Math.floor(seconds * 5);
  const amber = "#ffb23e", light = "#ffe799";
  // Draw only into free air. Built platforms, shoring, and the ore itself
  // stay legible in front of the metalwork.
  function bay(col, row, l, r, h, d, draw) {
    if ((col + r + 1) * Y < left || (col + l) * Y > left + width ||
        (row + d + 1) * Y < top || (row - h) * Y > top + height) return;
    ctx.save();
    ctx.translate(col * Y + 8, row * Y);
    ctx.beginPath();
    for (let i = l; i <= r; i++)
      for (let j = -h; j <= d; j++) {
        const x = col + i, y = row + j;
        if (!game.tile(x, y) && !game.construction.at(x, y))
          ctx.rect(i * Y - 8, j * Y, Y, Y);
      }
    ctx.clip();
    draw();
    ctx.restore();
  }
  function chevron(x, y, dx, dy, bright) {
    for (const a of [-1, 1])
      line(x - dx * 3 + dy * a * 4, y - dy * 3 + dx * a * 4,
        x + dx * 2, y + dy * 2, bright ? light : amber, 2);
    if (bright) glow(x, y, 14, "#ffa64455");
  }
  function board(x, y, text, dx, dy) {
    for (const i of [-20, 20]) {
      b(x + i - 1, y - 28, 3, 21, BA);
      b(x + i, y - 28, 1, 21, "#748594");
    }
    b(x - 32, y - 10, 64, 21, BA);
    b(x - 31, y - 9, 62, 18, "#ce7834");
    b(x - 31, y - 9, 62, 1, light);
    b(x - 30, y - 7, 60, 14, "#292231");
    const dir = dx || 1;
    returnLettering(ctx, x - dir * 7, y - 3, text, light);
    b(x + dir * 15, y - 6, 1, 12, "#925536");
    chevron(x + dir * 22, y, dx, dy, tick % 5 < 3);
    glow(x, y, 42, "#ffa64426");
  }
  if (installed.drain) {
    for (const dir of [1, -1]) {
      const row = dir > 0 ? drain.y : drain.end;
      bay(drain.x, row, 0, 14, 5, -1, () => {
        for (let i = 9; i <= 192; i += 23) {
          line(i, -80, i + 9, -64, "#1c2a43", 3);
          b(i, -80, 2, 42, "#2f4560");
          b(i, -79, 1, 23, "#7896a4");
        }
        b(8, -46, 187, 7, BA);
        b(8, -45, 187, 3, "#cc7336");
        b(8, -45, 187, 1, "#ffe078");
        for (let i = 0; i < 7; i++) {
          const x = 20 + i * 27;
          b(x - 6, -49, 13, 14, BA);
          chevron(x, -42, dir, 0, (tick - i * dir + 7) % 7 === 0);
        }
        board(dir === 1 ? 56 : 148, -63, dir === 1 ? "DRAIN" : "RETURN", dir, 0);
        if (dir === 1) {
          b(189, -44, 7, 26, BA);
          b(191, -43, 3, 25, amber);
          chevron(192, -11, 0, 1, tick % 4 < 2);
        }
      });
    }
    // A pair of guide ropes and pulsing lamps carry the turn down the face.
    bay(drain.cap, drain.y, -1, 1, -1, 40, () => {
      for (const x of [-20, 20]) {
        b(x - 1, 16, 3, 640, BA);
        b(x, 16, 1, 640, "#837150");
        for (let j = 0; j < 10; j++) {
          const y = j * 64 + 36;
          b(x - 3, y, 7, 13, BA);
          b(x - 1, y + 2, 3, 9, "#895033");
          if ((tick + 10 - j) % 5 === 0) {
            b(x - 1, y + 2, 3, 8, light);
            glow(x, y + 5, 15, "#ffa44870");
          }
        }
      }
    });
  }
  if (installed.ore) bay(ore.x, ore.y, -5, 5, 13, -1, () => {
    b(-88, -203, 176, 12, BA);
    b(-88, -202, 176, 3, "#658098");
    b(-88, -196, 176, 3, "#344c65");
    for (const s of [-1, 1]) {
      const x = 47 * s;
      for (let j = -185; j < -132; j += 5) {
        b(x - 2, j, 5, 7, BA);
        b(x + (j % 2 ? -1 : 0), j, 2, 4, "#8caabf");
      }
      b(x - 12, -191, 24, 11, BA);
      b(x - 10, -190, 20, 7, "#b36131");
      for (const i of [-6, 6]) {
        XE(ctx, x + i, -191, 5, 5, BA);
        XE(ctx, x + i, -191, 2, 2, "#829baa");
      }
      b(x - 4, -141, 9, 9, BA);
      b(x - 2, -140, 5, 5, amber);
      line(x, -131, x - s * 12, -119, "#345270", 3);
    }
    b(-55, -128, 110, 9, BA);
    b(-55, -128, 110, 2, "#93aebe");
    for (let i = -48; i < 50; i += 10) line(i, -125, i - 3, -121, amber, 3);
    glow(0, -126, 54, "#cf77ff44");
    board(0, -62, "ORE", 0, -1);
  });
  if (installed.sink) bay(sink.x, sink.y, -5, 5, 5, 8, () => {
    board(0, -62, "SINK", 0, 1);
    for (const s of [-1, 1]) {
      b(s * 77 - 2, -37, 5, 37, BA);
      b(s * 77 - 1, -35, 3, 14, amber);
      for (let j = 0; j < 4; j++) {
        const x = s * (60 - j * 16), y = j * 32 + 7;
        b(x - 7, y, 14, 17, "#15233d");
        chevron(x, y + 8, 0, 1, tick % 4 === j);
      }
    }
  });
}
