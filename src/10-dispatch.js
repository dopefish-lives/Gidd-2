// Small stencil used on the gantry and east office.
function yardStencil(ctx, text, cx, y, color) {
  const letters = {
    0: "75557",
    M: "57755",
    A: "25755",
    B: "65656",
    C: "34443",
    D: "65556",
    E: "74647",
    F: "74644",
    G: "34553",
    H: "55755",
    I: "72227",
    L: "44447",
    O: "75557",
    P: "65644",
    R: "65655",
    S: "74316",
    T: "72222",
    V: "55552",
    Y: "55222",
    1: "26227",
    4: "55711",
    7: "71122",
    " ": "00000",
    "-": "00700",
  };
  const { box: b } = X(ctx);
  let x = cx - text.length * 2;
  for (const c of text) {
    const rows = letters[c];
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 3; i++)
        if (Number(rows[j]) & (4 >> i)) b(x + i, y + j, 1, 1, color);
    x += 4;
  }
}
function drawDispatch(ctx, game) {
  const r = game.network.dispatchYard;
  if (
    !r ||
    r.scrapped ||
    Math.abs(game.x / Y - r.x - 18) > 47 ||
    Math.abs(game.y / Y - r.y) > 22
  )
    return;
  const { box: b, line: l, glow } = X(ctx),
    ink = "#111623",
    iron = "#455064",
    light = "#849ba2",
    amber = "#ffb540",
    mint = "#6cf5d6",
    rust = "#a44628";
  ctx.save();
  ctx.translate(r.x * Y, r.y * Y);
  // Roof truss and light pools.
  for (let i = 0; i < 37; i++) {
    const x = i * Y;
    b(x, -96, 16, 6, ink);
    b(x, -95, 16, 2, iron);
    l(x, -90, x + 8, -82, iron, 2);
    l(x + 8, -82, x + 15, -90, iron, 2);
    b(x, -82, 16, 2, ink);
    if (i % 6 === 1) {
      b(x, -80, 2, 8, ink);
      b(x - 7, -73, 16, 4, iron);
      b(x - 5, -69, 12, 2, "#fff6b8");
      glow(x, -66, 46, "#ffbe5559");
    }
  }
  for (const i of [1, 9, 27, 35]) {
    const x = i * Y;
    b(x, -81, 7, 81, ink);
    b(x + 2, -80, 3, 78, iron);
    for (let j = -72; j < 0; j += 16) b(x, j, 7, 2, light);
  }
  b(155, -80, 88, 16, ink);
  b(157, -78, 84, 12, "#335257");
  yardStencil(ctx, "LIVE-B DISPATCH", 199, -75, "#dfffe9");
  // West pigeonholes and east office.
  for (const x of [88, 504]) {
    b(x, -57, 61, 57, ink);
    b(x + 2, -54, 57, 52, "#294451");
    b(x - 2, -57, 65, 3, light);
    b(x + 2, -43, 57, 2, ink);
  }
  yardStencil(ctx, "FREIGHT", 119, -51, amber);
  yardStencil(ctx, "OFFICE", 535, -51, mint);
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++) {
      const x = 93 + i * 10,
        y = -39 + j * 8;
      b(x, y, 9, 7, ink);
      b(x + 1, y + 1, 7, 2, iron);
      if ((i + j) % 3) b(x + 1, y + 3, 6, 3, "#dfc99e");
    }
  b(86, -16, 66, 4, rust);
  b(86, -16, 66, 1, amber);
  b(115, -22, 10, 6, ink);
  b(117, -21, 6, 2, mint);
  b(512, -39, 45, 21, ink);
  b(514, -37, 41, 17, "#12353b");
  yardStencil(ctx, "FLIGHT 17", 535, -34, mint);
  for (let i = 0; i < 17; i++) b(518 + i * 2, -25, 1, 3, amber);
  b(500, -14, 64, 14, ink);
  b(500, -14, 64, 2, light);
  b(524, -20, 18, 6, iron);
  b(526, -19, 14, 3, r.archive ? mint : amber);
  for (const i of [3, 29]) {
    const x = i * Y + 8,
      c = r.park ? mint : "#ff7651";
    b(x - 3, -32, 6, 32, iron);
    b(x - 9, -34, 18, 23, ink);
    b(x - 7, -32, 14, 19, "#9f532a");
    b(x - 5, -30, 10, 3, c);
    b(x - 5, -25, 10, 10, ink);
    const end = r.park ? -16 : -24;
    l(x, -20, x + 4, end, light, 2);
    b(x + 2, end - 1, 6, 3, c);
    glow(x, -29, 13, c + "66");
  }
  const px = Math.round(loaderX(r) - r.x * Y),
    park = yardParked(r);
  for (let i = 10; i <= 26; i++) {
    const x = i * Y;
    b(x, 0, 16, 11, ink);
    b(x, 1, 16, 2, light);
    b(x, 8, 16, 2, rust);
    for (const dx of [2, 10]) {
      b(x + dx, 3, 5, 5, iron);
      b(x + dx + 1, 4, 3, 2, light);
      b(x + dx + Math.abs(px % 4), 4, 1, 3, ink);
    }
    b(x, 8, 7, 2, amber);
  }
  // Overhead cable, counterweight and pallet.
  b(157, -60, 278, 6, ink);
  b(157, -59, 278, 1, light);
  b(px - 13, -59, 26, 8, rust);
  b(px - 11, -58, 22, 3, amber);
  for (const dx of [-16, 14]) {
    b(px + dx, -53, 2, 40, light);
    b(px + dx - 2, -21, 6, 10, ink);
  }
  b(px - 18, -16, 36, 14, ink);
  b(px - 17, -15, 34, 4, amber);
  b(px - 15, -11, 30, 7, rust);
  for (let i = -14; i < 15; i += 7) l(px + i, -11, px + i - 3, -5, ink, 3);
  for (const dx of [-12, 7]) {
    b(px + dx, -5, 6, 6, ink);
    b(px + dx + 1, -4, 4, 3, light);
  }
  const lamp = park ? mint : amber;
  b(px - 2, -62, 5, 3, lamp);
  glow(px, -61, 13, lamp + "88");
  ctx.restore();
}
