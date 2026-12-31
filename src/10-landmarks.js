// Each silhouette is anchored at the skyline. Draw the sunny side on the
// left so the masonry, timber, and steel pick up the same light as the hills.
function paintLandmark(ctx, kind, x, y, palette) {
  const { box, line } = X(ctx);
  const { ink, shade, light, roof, glow, wall } = palette;
  ctx.save();
  ctx.translate(x, y);

  function arch(cx, top, height, color = glow) {
    box(cx - 2, top + 1, 5, height - 1, ink);
    box(cx - 1, top, 3, 1, ink);
    box(cx - 1, top + 2, 3, height - 3, color);
    box(cx, top + 1, 1, height - 2, shade);
    box(cx - 2, top + height, 5, 1, light);
  }

  // A steep hip roof. The ridge can be as narrow as one pixel.
  function cap(cx, base, half, high, color = roof, ridge = 0) {
    for (let i = 0; i < high; i++) {
      const r = ridge + Math.round((half - ridge) * i / (high - 1));
      const row = base - high + i;
      box(cx - r, row, r * 2 + 1, 1, ink);
      if (r < 2) continue;
      box(cx - r + 1, row, r * 2 - 2, 1, color);
      box(cx - r + 1, row, 1, 1, light);
      if (r >= 4) box(cx + Math.floor(r / 2), row, Math.ceil(r / 2), 1, shade);
    }
    box(cx - half, base, half * 2 + 1, 2, ink);
    box(cx - half + 1, base, half * 2 - 1, 1, color);
  }

  function house(left, floor, width, height, color) {
    const top = floor - height;
    box(left, top, width, height, ink);
    box(left + 1, top + 1, width - 2, height - 2, color);
    box(left + width - 6, top + 1, 5, height - 2, shade);
    box(left + 1, top + 1, 1, height - 2, light);
    for (let u = left + 3; u < left + width - 7; u += 5) {
      box(u, top + 3, 4, 5, ink);
      box(u + 1, top + 4, 2, 3, glow);
    }
    const half = Math.floor(width / 2);
    cap(left + half, top, half + 1, 6, roof, half - 4);
  }

  function wheel(cx, cy, r) {
    for (let j = -r; j <= r; j++) {
      const w = Math.round(Math.sqrt(r * r - j * j));
      box(cx - w, cy + j, 2 * w + 1, 1, ink);
      if (w > 1) box(cx - w + 1, cy + j, 2 * w - 1, 1, shade);
      if (w > 3 && Math.abs(j) < r - 1) box(cx - w + 2, cy + j, 2 * w - 3, 1, light);
    }
    const a = Math.round(r * 0.63);
    for (const sign of [-1, 1])
      line(cx - a, cy - sign * a, cx + a, cy + sign * a, ink);
    box(cx - 1, cy - 1, 3, 3, ink);
    box(cx, cy, 1, 1, roof);
  }

  if (kind === "beacon") {
    // A skerry with a low keeper's cottage, iron gallery, and copper cupola.
    for (let i = 0; i < 10; i++) {
      const left = -21 - Math.floor(i * 4 / 3);
      box(left, -10 + i, 28 + 3 * i, 1, ink);
      if (i < 6) box(left + 2, -10 + i, 17 - i, 1, shade);
    }
    for (const [u, v, w] of [[-30, -4, 7], [-22, -8, 8], [-15, -3, 6], [0, -6, 8], [26, -3, 7]]) {
      box(u, v, w, -v, ink);
      box(u + 1, v, w - 2, 1, light);
      box(u + 2, v + 1, 3, 1, shade);
    }
    box(1, -5, 30, 5, ink);
    box(22, -25, 4, 12, ink);
    box(22, -25, 3, 2, light);
    house(5, -5, 24, 11, "#b94c3e");
    box(17, -12, 4, 7, ink);
    box(18, -11, 2, 6, shade);
    for (let i = 0; i < 35; i++) {
      const r = 5 + Math.floor(i / 8), row = i - 45;
      const red = i >= 8 && i < 19;
      box(-9 - r, row, 2 * r + 1, 1, ink);
      box(-8 - r, row, r + 2, 1, red ? "#db4a35" : "#fff8de");
      box(-6, row, r - 3, 1, red ? "#8f353a" : "#9eafba");
      box(-8 - r, row, 1, 1, red ? "#ff8e5a" : wall);
    }
    for (const row of [-40, -30, -20]) {
      box(-10, row, 3, 4, ink);
      box(-9, row + 1, 1, 2, glow);
    }
    box(-20, -12, 23, 3, ink);
    box(-19, -12, 17, 1, light);
    box(-18, -46, 19, 3, ink);
    box(-19, -47, 21, 1, light);
    box(-18, -51, 19, 1, ink);
    for (let u = -18; u <= 0; u += 3) box(u, -51, 1, 5, ink);
    box(-15, -56, 13, 9, ink);
    box(-14, -55, 11, 7, "#ec8735");
    box(-12, -55, 7, 7, glow);
    box(-10, -54, 3, 5, "#ffffef");
    for (const u of [-12, -6]) box(u, -55, 1, 7, shade);
    cap(-9, -57, 8, 5, "#bd4634", 2);
    box(-9, -65, 1, 4, ink);
    box(-10, -65, 3, 2, light);
  } else if (kind === "castle") {
    // The short outer turrets frame a taller copper spire and gatehouse.
    function tower(cx, top, r, height) {
      box(cx - r, top, 2 * r + 1, -top, ink);
      box(cx - r + 1, top + 2, 2 * r - 1, -top - 4, wall);
      box(cx + 2, top + 2, r - 2, -top - 4, shade);
      box(cx - r + 1, top + 3, 2, -top - 6, light);
      for (let v = top + 4; v < -6; v += 10) arch(cx - 1, v, 5);
      box(cx - r - 1, top + 1, 2 * r + 3, 2, ink);
      cap(cx, top, r + 2, height, "#396476", 1);
      box(cx, top - height - 4, 1, 6, ink);
      box(cx - 1, top - height - 2, 3, 2, glow);
    }
    tower(-16, -35, 6, 16);
    tower(17, -33, 5, 15);
    tower(0, -41, 7, 20);
    box(1, -65, 10, 4, roof);
    box(8, -64, 5, 2, roof);
    box(4, -65, 1, 4, light);
    box(1, -64, 9, 1, light);
    house(-43, 0, 86, 15, wall);
    house(-22, 0, 45, 28, wall);
    for (let u = -17; u <= 17; u += 8) arch(u, -14, 8);
    for (const u of [-40, 39]) tower(u, -20, 5, 11);
    for (const u of [-23, 23]) tower(u, -26, 6, 13);
    box(-8, -22, 17, 22, ink);
    box(-7, -21, 15, 20, wall);
    cap(0, -22, 10, 12);
    arch(0, -18, 5);
    box(-5, -9, 11, 9, ink);
    box(-3, -11, 7, 3, ink);
    for (let u = -3; u <= 3; u += 2) box(u, -8, 1, 8, shade);
    for (const u of [-13, 10]) {
      box(u, -23, 4, 12, roof);
      box(u + 1, -23, 1, 11, light);
      box(u, -20, 4, 1, light);
    }
    box(-48, -2, 96, 2, ink);
  } else if (kind === "windmill") {
    // A timber smock mill. A quarter turn preserves the one-pixel slats.
    for (let i = 0; i < 37; i++) {
      const r = 9 + Math.floor(i / 5), row = i - 37;
      box(-r, row, 2 * r + 1, 1, ink);
      box(1 - r, row, r + 4, 1, i % 4 ? "#985339" : "#713c38");
      box(1 - r, row, 2, 1, light);
      box(5, row, r - 5, 1, i % 4 ? shade : ink);
    }
    cap(0, -38, 12, 9, roof, 3);
    box(-3, -12, 8, 12, ink);
    box(-2, -11, 6, 11, shade);
    line(-2, -10, 3, -3, light);
    line(3, -10, -2, -3, light);
    arch(0, -26, 7);
    for (const d of [-1, 1]) line(18 * d, -12, 12 * d, -5, ink, 2);
    box(-20, -14, 41, 3, ink);
    box(-20, -14, 41, 1, light);
    box(-20, -19, 41, 1, ink);
    for (let u = -20; u <= 20; u += 5) box(u, -19, 1, 6, ink);
    ctx.save();
    ctx.translate(0, -33);
    for (let j = 0; j < 4; j++) {
      line(-1, -1, 28, -16, ink, 3);
      line(0, 0, 29, -15, light);
      for (let row = 0; row <= 7; row++) {
        for (let i = 0; i <= 20; i++) {
          const u = 9 + i + Math.round(row * 0.4);
          const edge = !row || row === 7 || !i || i === 20;
          const color = edge ? ink : i % 4 === 0 ? shade : wall;
          box(u, row + Math.floor(-u / 2), 1, 1, color);
        }
      }
      // Rotate around the centre of the hub pixel.
      ctx.transform(0, 1, -1, 0, 1, 0);
    }
    wheel(0, 0, 4);
    ctx.restore();
    box(-17, -2, 35, 2, ink);
  } else if (kind === "church") {
    const red = "#b4493a";
    // A red plank chapel with white corner boards and an open belfry.
    box(-36, -3, 73, 3, ink);
    box(-14, -20, 45, 18, ink);
    for (let u = -13; u <= 29; u++)
      box(u, -19, 1, 16, u % 4 ? red : "#893d39");
    for (const u of [-12, 28]) box(u, -19, 2, 16, wall);
    for (const u of [-5, 4, 13, 22]) {
      box(u - 3, -14, 7, 10, wall);
      box(u - 2, -15, 5, 2, wall);
      arch(u, -14, 9);
      box(u - 1, -10, 3, 1, ink);
    }
    cap(8, -20, 26, 13, shade, 15);
    for (let u = -7; u <= 20; u += 5) line(u, -32, u - 5, -21, ink);
    box(-17, -20, 51, 1, wall);
    box(30, -15, 6, 12, ink);
    box(30, -14, 4, 11, red);
    line(29, -21, 35, -15, wall);
    box(-30, -36, 20, 34, ink);
    box(-29, -33, 18, 30, red);
    for (let u = -28; u <= -12; u += 4) box(u, -32, 1, 28, "#893d39");
    box(-16, -32, 5, 29, shade);
    for (const u of [-29, -17]) box(u, -33, 2, 30, wall);
    box(-31, -23, 22, 2, wall);
    for (const u of [-24, -18]) arch(u, -31, 7, ink);
    box(-29, -33, 18, 1, light);
    cap(-20, -35, 12, 15, shade);
    box(-20, -61, 1, 14, ink);
    box(-23, -58, 7, 2, ink);
    box(-20, -61, 1, 10, glow);
    box(-23, -58, 7, 1, glow);
    box(-28, -11, 14, 9, wall);
    cap(-21, -12, 9, 8, shade);
    box(-24, -10, 7, 8, ink);
    box(-21, -9, 1, 7, light);
    box(-30, -2, 18, 1, shade);
  } else if (kind === "harbour") {
    // A luffing dock crane, with a second rope holding the load level.
    function container(u, v, color) {
      box(u, v, 19, 9, ink);
      box(u + 1, v + 1, 17, 7, color);
      box(u + 1, v + 1, 16, 1, light);
      for (let i = 3; i < 17; i += 3) box(u + i, v + 3, 1, 5, ink);
      box(u + 17, v + 2, 1, 6, shade);
    }
    box(-50, -4, 101, 4, ink);
    box(-49, -4, 99, 1, light);
    for (let u = -48; u < 46; u += 8) box(u, -2, 5, 2, shade);
    for (const d of [-1, 1]) {
      line(-16 + d * 6, -23, -16 + d * 14, -7, ink, 4);
      line(-15 + d * 6, -23, -15 + d * 14, -7, roof);
      box(-20 + d * 14, -7, 10, 3, ink);
    }
    box(-29, -27, 30, 6, ink);
    box(-28, -26, 28, 3, roof);
    box(-35, -34, 15, 10, ink);
    box(-34, -33, 13, 5, shade);
    line(-29, -34, -19, -51, ink, 2);
    line(-18, -50, 0, -26, ink, 2);
    line(-17, -49, -17, -29, ink);
    line(-18, -50, 39, -57, ink);
    line(-18, -49, 18, -44, ink);
    wheel(-18, -50, 3);
    for (let u = -2; u < 38; u += 8) {
      const row = -33 - (u + 2) / 2;
      line(u, row, u + 4, row + 3, shade);
      line(u + 4, row + 3, u + 8, row - 4, shade);
    }
    for (const v of [-34, -28]) {
      line(-6, v + 2, 40, v - 21, ink, 2);
      line(-6, v + 2, 40, v - 21, roof);
    }
    box(-15, -37, 15, 12, ink);
    box(-14, -36, 13, 10, roof);
    box(-13, -35, 11, 5, wall);
    for (const u of [-10, -6]) box(u, -35, 1, 5, ink);
    box(-16, -38, 17, 2, ink);
    box(-15, -38, 14, 1, light);
    wheel(39, -55, 3);
    for (const u of [38, 41]) box(u, -54, 1, 23, ink);
    box(37, -32, 6, 4, ink);
    for (const u of [31, 48]) line(39, -28, u, -23, ink);
    container(30, -23, roof);
    container(8, -13, shade);
    container(9, -22, "#35777f");
    container(-50, -13, roof);
    container(-50, -22, shade);
    container(28, -13, "#a95c3d");
  } else if (kind === "derrick") {
    // Twin sheaves above the shaft, a sloping tramway, and the pump house.
    box(-47, -3, 95, 3, ink);
    box(-39, -32, 6, 22, ink);
    box(-38, -31, 2, 20, roof);
    box(-40, -34, 8, 3, ink);
    box(-39, -34, 6, 1, light);
    for (const d of [-1, 1]) {
      line(-9 + d * 6, -47, -9 + d * 15, -6, ink, 4);
      line(-8 + d * 6, -47, -8 + d * 15, -6, roof);
      line(-9 + d * 4, -45, -9 + d * 4, -2, shade, 2);
    }
    for (let j = 0; j < 4; j++) {
      const r = 6 + j * 2, v = -45 + j * 10;
      line(-7 - r, v, -5 + r, v + 10, ink, 2);
      line(-7 + r, v, -9 - r, v + 10, ink, 2);
      box(-9 - r, v, r * 2 + 5, 2, ink);
      box(-8 - r, v, r * 2 + 3, 1, light);
    }
    for (const u of [-14, -3]) {
      line(u, -60, 33, -20, shade);
      wheel(u, -55, 7);
    }
    box(-22, -49, 28, 4, ink);
    box(-21, -49, 26, 1, light);
    box(-22, -53, 28, 1, ink);
    for (let u = -22; u <= 5; u += 3) box(u, -53, 1, 5, ink);
    box(-22, -63, 28, 2, ink);
    box(-17, -64, 18, 1, roof);
    for (let i = 0; i < 36; i++) {
      const v = -40 + Math.floor(i * 0.62);
      box(i - 3, v, 1, 8, ink);
      box(i - 3, v + 1, 1, 4, i % 4 ? roof : shade);
      box(i - 3, v, 1, 1, light);
      if (i % 10 === 5) box(i - 3, v + 8, 2, -v - 8, ink);
    }
    house(-46, -3, 25, 13, roof);
    house(-17, -3, 19, 13, shade);
    house(16, -3, 29, 17, "#9d5140");
    box(22, -11, 10, 9, ink);
    for (let j = 0; j < 3; j++) box(23, -10 + 3 * j, 8, 2, shade);
    box(39, -14, 7, 12, ink);
    box(40, -13, 5, 10, roof);
  }
  ctx.restore();
}
