// Åsby's arches leave room for the line above them. In this release the
// track is still empty. The road bridges use two towers and a suspended deck.
function paintCrossing(ctx, p, rail) {
  const { box, line } = X(ctx);
  const y = rail ? 106 : 118;
  if (rail) {
    for (let x = 0; x < relayWidth; x += 50) {
      for (let i = 0; i < 50; i++) {
        const d = i - 25;
        const arc = Math.round(Math.sqrt(Math.max(0, 20 * 20 - d * d)));
        const h = Math.abs(d) > 20 ? 45 : 28 - arc;
        box(x + i, y, 1, h, p.ink);
        box(x + i, y + 3, 1, h - 7, p.shade);
        box(x + i, y + h - 6, 1, 2, p.mid);
        if (d < -20) box(x + i, y + 4, 1, h - 6, p.mid);
      }
      for (let j = 0; j < 5; j++) box(x - 5, y + 11 + 6 * j, 9, 1, p.ink + "87");
      box(x - 7, y + 38, 14, 7, p.shade);
      box(x - 7, y + 38, 14, 1, p.wall);
      box(x - 8, y + 41, 16, 5, p.ink);
    }
    for (let x = 0; x < relayWidth; x += 80) {
      box(x, y - 23, 2, 23, p.ink);
      box(x - 2, y - 22, 8, 1, p.shade);
      box(x + 4, y - 21, 2, 2, p.glow);
    }
    box(0, y - 19, relayWidth, 1, p.shade);
    box(0, y - 14, relayWidth, 1, p.shade);
  } else {
    for (const x of [214, 397, 580, 763]) {
      for (let j = -91; j <= 91; j++) {
        const d = Math.round(57 * (1 - Math.abs(j) / 91) ** 2);
        box(x + j, y - 7 - d, 1, 2, p.ink);
        if (j % 7 === 0) box(x + j, y - 6 - d, 1, d + 6, p.shade);
      }
      box(x - 6, y + 1, 13, 30, p.ink);
      for (const dx of [-5, 3]) {
        box(x + dx, y - 69, 3, 70, p.ink);
        box(x + dx, y - 69, 1, 68, p.roof);
        box(x + dx, y - 70, 2, 1, p.light);
      }
      for (let j = 1; j <= 6; j++)
        line(x - 4, y - j * 10, x + 3, y - j * 10 - 8, p.shade, 2);
    }
  }
  box(0, y - 1, relayWidth, 5, p.ink);
  box(0, y - 2, relayWidth, 1, p.wall);
  for (let x = 0; x < relayWidth; x += 8) box(x, y - 4, 1, 3, p.ink);
  box(0, y - 5, relayWidth, 1, p.ink);
}

function paintSkyline(ctx, kind, x, y, p) {
  if (kind === "viaduct" || kind === "suspension")
    return paintCrossing(ctx, p, kind === "viaduct");
  const { ink, shade, mid, light, roof, wall, glow } = p;
  const { box, line } = X(ctx);
  ctx.save();
  ctx.translate(x, y);
  if (kind === "observatory") {
    box(-37, -17, 74, 17, ink);
    box(-35, -15, 41, 14, mid);
    for (let j = -33; j <= 31; j += 7) box(j, -12, 4, 6, j % 3 ? glow : ink);
    XE(ctx, 0, -22, 27, 27, ink);
    XE(ctx, -2, -23, 24, 24, mid);
    XE(ctx, -6, -23, 19, 23, wall);
    for (let j = 0; j < 4; j++) {
      const w = 3 + j * 2;
      box(-12 - w, -42 + j * 2, w, 2, light);
    }
    line(-5, -46, 13, -20, shade, 5);
    line(-9, -38, -33, -58, ink, 7);
    line(-9, -38, -33, -58, mid, 4);
    line(-34, -60, -39, -54, ink, 5);
    line(-35, -60, -40, -54, light, 2);
    box(-28, -22, 56, 22, shade);
    box(-27, -21, 28, 20, wall);
    box(-29, -23, 58, 3, ink);
    for (let i = -22; i < 25; i += 8) {
      box(i, -17, 5, 11, ink);
      box(i + 1, -16, 3, 5, glow);
    }
  } else if (kind === "dish") {
    for (const direction of [-1, 1]) {
      line(0, -34, direction * 18, -3, ink, 3);
      line(direction * 7, -18, direction * -13, -7, shade, 2);
    }
    box(-22, -6, 45, 6, ink);
    for (let i = -32; i <= 32; i++) {
      const depth = Math.round((1 - (i / 32) ** 2) * 17);
      const h = -51 + Math.round(i * 0.63);
      box(i, h, 1, depth + 2, ink);
      box(i, h, 1, depth, i % 8 ? shade : mid);
      box(i, h, 1, 2, wall);
    }
    line(-31, -70, 17, -78, ink);
    line(32, -31, 17, -78, ink);
    line(-4, -41, 17, -78, wall, 2);
    box(15, -81, 5, 5, ink);
    box(16, -82, 2, 2, glow);
  } else if (kind === "tower") {
    for (const d of [-1, 1]) {
      line(9 * d, -45, 16 * d, -1, ink, 4);
      line(9 * d, -45, 16 * d, -1, wall);
      line(10 * d, -40, -12 * d, -20, shade, 2);
      line(13 * d, -20, -14 * d, -2, shade, 2);
    }
    box(-17, -46, 36, 4, ink);
    box(-13, -62, 28, 17, ink);
    box(-12, -54, 17, 7, roof);
    for (let i = -11; i <= 12; i += 5) box(i, -60, 4, 6, i % 2 ? glow : wall);
    for (let i = 0; i <= 8; i++) box(-17 + i * 2, -62 - i, 36 - i * 4, 1, i < 2 ? ink : roof);
    box(0, -83, 1, 16, ink);
    box(1, -82, 11, 5, roof);
    box(3, -82, 1, 5, glow);
    box(1, -80, 11, 1, glow);
  } else if (kind === "foundry") {
    for (const [left, h] of [[-36, 78], [-19, 67], [27, 54]]) {
      box(left, -h, 10, h, ink);
      box(left + 1, -h, 4, h, roof);
      for (let j = 5; j < 24; j += 10) box(left, -h + j, 9, 5, wall);
      box(left - 1, -h, 12, 4, ink);
      box(left, -h, 8, 1, glow);
    }
    for (let i = -53; i < 52; i += 21) {
      box(i, -26, 21, 26, shade);
      for (let j = 0; j < 21; j++) box(i + j, -25 - (j >> 1), 1, 11, ink);
      for (let j = 2; j < 18; j += 5) {
        box(i + j, -20, 3, 8, glow);
        box(i + j, -8, 3, 6, ink);
      }
      box(i, -17, 21, 1, ink);
    }
  } else if (kind === "schooner") {
    for (const [pole, h] of [[-22, 54], [3, 69], [27, 43]]) {
      box(pole, -h, 2, h, ink);
      box(pole - 9, -h, 9, 4, roof);
      line(pole + 1, -h + 4, pole - 25, -9, shade);
      for (let j = 0; j < 3; j++) {
        const top = -h + 8 + Math.floor(j * (h - 17) / 3);
        const w = 14 + j * 3;
        box(pole - w / 2 - 2, top, w + 4, 1, ink);
        for (let row = 1; row < Math.floor((h - 17) / 3); row++) {
          const left = pole - w / 2 - 2 * Math.sin(row / 5);
          box(left, top + row, w, 1, wall);
          box(left, top + row, w - 5, 1, light);
        }
      }
    }
    for (let i = 0; i < 9; i++) box(-48 + 2 * i, i - 9, 90 - i * 3, 1, i === 4 ? roof : ink);
    for (let i = -32; i <= 34; i += 6) box(i, -7, 2, 2, glow);
    line(-40, -6, -58, -16, ink, 2);
  } else if (kind === "balloon") {
    for (let i = -25; i <= 25; i++) {
      const w = Math.round(22 * Math.sqrt(1 - (i / 25) ** 2));
      box(-w, i - 75, w * 2 + 1, 1, ink);
      if (w > 1) {
        box(-w + 1, i - 75, w * 2 - 1, 1, roof);
        box(-w * 0.68, i - 75, Math.ceil(w * 0.46), 1, light);
        box(w * 0.28, i - 75, Math.ceil(w * 0.38), 1, wall);
      }
    }
    for (const d of [-1, 1]) line(11 * d, -54, 3 * d, -41, ink);
    box(-5, -44, 11, 7, ink);
    box(-4, -43, 6, 4, wall);
    box(-1, -49, 3, 5, glow);
  } else paintLandmark(ctx, kind, 0, 0, p);
  ctx.restore();
}
