// Blind Rootwild burrower. The pale feelers and digging claws lead the body.
function drawBurrower(ctx, room, clock) {
  const { box: b, line: l } = X(ctx);
  const { phase, ticks, steps } = room;
  const back = phase === "return";
  const walking = back || phase === "dig";
  const feeding = phase === "feed";
  const warning = phase === "warning";
  const pulse = Math.sin(clock * (walking ? 34 : feeding ? 19 : 3));
  const crawl = walking ? Math.min(1, ticks / (back ? 30 : 19)) : 0;
  const progress = (steps + (back ? -crawl : crawl)) / bankWidth;
  const x = (denColumn + 1.5 - progress * (bankWidth + 1)) * Y;
  const ink = "#180f23",
    rust = "#93422f",
    copper = "#ec9151",
    bone = "#ffdb98";
  ctx.save();
  ctx.translate(Math.round(x), 0);
  if (back) ctx.scale(-1, 1);
  b(-14, -2, 31, 2, "#0d0a19");
  for (let n = 0; n < 3; n++) {
    const foot = -6 + n * 8,
      step = walking ? Math.round(Math.sin(clock * 28 + n * 2) * 2) : 0;
    l(foot, -7, foot + step, -3, ink, 3);
    b(foot - 2 + step, -3, 6, 3, ink);
    b(foot - 1 + step, -3, 4, 2, rust);
    b(foot - 2 + step, -2, 2, 1, bone);
  }
  ctx.translate(
    0,
    Math.round(pulse * (warning ? 1.5 : 0.6)) - (warning ? 3 : 0),
  );
  l(10, -10, 20, -6, ink, 4);
  l(12, -10, 21, -6, rust, 2);
  b(-11, -15, 25, 10, ink);
  b(-8, -18, 18, 14, ink);
  for (let n = 3; n >= 0; n--) {
    const u = n * 6 - 10,
      v = -19 + Math.abs(n - 1) * 2;
    b(u, v + 2, 10, 10, ink);
    b(u + 2, v, 6, 3, ink);
    b(u + 1, v + 3, 8, 7, "#583043");
    b(u + 2, v + 1, 5, 7, rust);
    b(u + 2, v + 2, 6, 3, copper);
    b(u + 2, v + 1, 4, 2, "#ffd78b");
    b(u + 8, v + 6, 1, 3, "#bc6748");
    b(u + 3, v + 8, 2, 1, "#d98252");
  }
  const bob = feeding ? Math.round(pulse * 2) : 0;
  ctx.translate(0, bob);
  b(-15, -13, 10, 9, ink);
  b(-17, -10, 7, 5, ink);
  b(-14, -12, 7, 6, "#845061");
  b(-13, -12, 5, 2, "#e69b70");
  b(-16, -9, 4, 3, "#db8062");
  b(-16, -9, 2, 1, bone);
  for (const n of [-1, 1]) {
    const end = -9 + n * 4 + Math.round(pulse);
    l(-15, -8, -21, end, "#f8ae79");
    b(-22, end, 2, 1, bone);
  }
  const reach = walking || warning ? Math.round(pulse * 3) : 0;
  b(-11, -8, 7, 5, ink);
  b(-10, -8, 5, 3, copper);
  for (let n = 0; n < 3; n++) {
    const x = -13 - n * 2 + reach,
      y = -3 - n * 2;
    l(x + 3, y, x, y + 1, ink, 3);
    l(x + 3, y, x, y + 1, bone, 1);
  }
  ctx.restore();
}
function drawGallery(ctx, game, clock) {
  const room = game.network.gallery;
  if (
    !room ||
    Math.abs(game.x / Y - room.x - 11) > 40 ||
    Math.abs(game.y / Y - room.y) > 20
  )
    return;
  const { box: b, line: l, glow } = X(ctx);
  ctx.save();
  ctx.translate(room.x * Y, room.y * Y);
  for (const [x, length, dir] of [
    [32, 50, 1],
    [57, 22, -1],
    [94, 32, -1],
    [246, 21, 1],
    [310, 60, -1],
    [329, 36, -1],
  ]) {
    let u = x;
    for (let n = 0; n < length; n++) {
      const v = n - 81;
      if (n % 4 === 0) u += Math.round(Math.cos(n * 0.15 + x) * 2) + dir;
      b(u, v, n < length * 0.55 ? 5 : 3, 2, "#452331");
      b(u + 1, v, 1, 1, "#b86443");
      if (n % 16 === 7) l(u, v, u - 6 * dir, v + 9, "#834433");
    }
  }
  for (const [x, y, size] of [
    [20, 0, 6],
    [31, 0, 4],
    [80, 0, 3],
    [145, -48, 4],
    [154, -48, 3],
    [202, -48, 5],
    [273, 0, 5],
    [287, 0, 3],
    [314, 0, 7],
    [326, 0, 4],
  ]) {
    if (!game.tile(room.x + Math.floor(x / Y), room.y + y / Y)) continue;
    const h = y - 2 * size;
    glow(x, h, 4 * size, "#44ffcb44");
    b(x - 1, h, 3, y - h, "#388a91");
    b(x, h, 1, y - h, "#9cfbe3");
    b(x - size, h, size * 2 + 1, 3, "#16506b");
    b(x - size + 1, h - 2, size * 2 - 1, 4, "#2ab7b2");
    b(x - size + 2, h - 3, size * 2 - 3, 2, "#6bf2ce");
    b(x - 1, h - 3, 2, 2, "#dbffca");
    b(x - size, h + 1, size * 2 + 1, 1, "#afffe4");
    const a = clock * 0.6 + x;
    b(
      x + Math.round(4 * Math.sin(a)),
      h - 4 - Math.floor((a % 1) * 9),
      1,
      1,
      "#94efd4",
    );
  }
  if (room.phase === "listen") {
    for (const beat of [24, 68]) {
      const age = room.ticks - beat;
      if (age < 0 || age >= 33) continue;
      ctx.save();
      ctx.globalAlpha = 1 - age / 33;
      for (const side of [-1, 1]) {
        const col = (side < 0 ? bankLeft : denColumn) * Y;
        const u = col + side * (4 + Math.round(age / 2));
        for (const slope of [-1, 0, 1])
          l(u, -17 + slope * 5, u + side * 5, -17 + slope * 9, "#ffe2a0", 2);
      }
      ctx.restore();
    }
  }
  drawBurrower(ctx, room, clock);
  ctx.restore();
}
