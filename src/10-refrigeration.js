// Dark, inclined bands fold around the lighter inclusions. Generate one
// periodic sheet, so adjoining rock tiles share their grain across cuts.
function frostGneiss() {
  const ctx = oq(512, 512), rand = LA(2500);
  const { box: b, line } = X(ctx);
  b(0, 0, 512, 512, "#14203c");
  for (let n = 0; n < 680; n++) {
    const x = rand(512), y = rand(512), width = 12 + rand(48), h = 4 + rand(16);
    const shade = ["#263960", "#1a2a4b", "#192748", "#203255", "#192e52"][rand(5)];
    for (const ox of [x, x - 512]) for (const oy of [y, y - 512, y + 512]) {
      if (ox + width < 0 || oy + h < 0 || oy - width / 2 >= 512) continue;
      for (let u = 0; u < width; u++) {
        const d = Math.floor(Math.min(h, u * 0.6, (width - u) * 0.7));
        const top = oy - (u >> 1) - (d >> 1);
        b(ox + u, top, 1, d + 2, shade);
        b(ox + u, top, 1, 1, "#385880");
        if (d >= 7) b(ox + u, top + d - 2, 1, 2, "#101c37");
      }
    }
  }
  for (let i = 0; i < 1450; i++) {
    const x = rand(512), y = rand(512), w = rand(6);
    line(x, y, x + w, y - (w >> 1), i % 9 ? "#121e396b" : "#5778a1");
  }
  return ctx.canvas;
}

function drawColdVault(ctx, left, top, width, height, seconds) {
  const { box: b, line } = X(ctx);
  const time = signalMotion.matches ? 0 : seconds;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#0b1033");
  sky.addColorStop(0.55, "#334275");
  sky.addColorStop(1, "#0e2741");
  b(0, 0, width, height, sky);
  for (const band of [0, 1]) {
    const drift = Math.floor(left * 0.15), mid = height * (band ? 0.56 : 0.42);
    const shade = band ? "#52ffda" : "#c385ff";
    const curtain = ctx.createLinearGradient(0, -110, 0, 8);
    curtain.addColorStop(0, shade + "00");
    curtain.addColorStop(0.91, shade + "78");
    curtain.addColorStop(1, shade + "00");
    for (let i = 0; i < width; i += 2) {
      const col = i + drift, u = col / 39 + band * 3 + time * 0.24;
      const wave = mid + Math.sin(u * 0.65) * 35 + Math.sin(u * 1.8) * 13;
      const y = Math.round(wave + 4 * Math.sin(u * 5 + time * 0.47));
      ctx.save();
      ctx.translate(i, y);
      b(0, -110, 2, 118, curtain);
      b(0, -70 + ((col * 19) % 43), 1, 37, shade + "2e");
      b(0, -3, 2, 2, shade + "85");
      ctx.restore();
    }
  }
  // Two ranks of pillars at different distances from the shaft.
  for (const rank of [0, 1]) {
    const shift = Math.round(left * (rank ? 0.55 : 0.29));
    for (let i = Math.floor(shift / 54) - 1; i * 54 < shift + width; i++) {
      const rand = LA(i * 92835 + rank * 971);
      const x = i * 54 - shift + rand(22), w = 5 + rand(26);
      const y = height - rand(Math.round(height * 0.65)) - 18;
      const stone = rank ? "#111934" : "#223254";
      const cap = rank ? "#25507a" : "#3774a0";
      for (let j = 0; j < w; j++) {
        const tip = y + Math.abs(j - (w >> 2)) * 2;
        b(x + j, tip, 1, height, stone);
        b(x + j, tip, 1, 2 + rand(5), cap);
      }
      b(x, y + w, 2, height, cap);
      if (rand(3) === 0) {
        b(x + 2, 0, w - 3, y + w + 4, stone);
        for (let k = -60; k < height; k += 52)
          line(x, k + 38 - (top * 0.3) % 52, x + w, k + 26 - (top * 0.3) % 52, cap, 2);
      }
    }
  }
}

function drawSplitIcicles(ctx, x, y, seed) {
  if (seed % 5 > 1) return;
  const b = X(ctx).box;
  for (const dx of [0, 6, 11]) {
    const length = 4 + ((seed * 7 + dx * 13) % 16);
    for (let i = 0; i < length; i++) {
      const w = Math.ceil(5 * (1 - i / length));
      b(x + dx, y + i, w, 1, "#3475a7");
      b(x + dx + 1, y + i, 1, 1, i < length / 2 ? "#68bdde" : "#b2fff7");
    }
  }
}

const frozenTiles = new Map();
function drawFrozenTile(ctx, game, col, row, tile) {
  const x = col * Y, y = row * Y;
  if (tile === FROST_CASE) {
    const p = game.network?.plants?.find(p => p.caseX === col && p.caseY === row);
    drawFreightCase(ctx, x, y, [1, 0, 2][p?.id ?? 0]);
    const b = X(ctx).box;
    b(x, y, 16, 1, "#cdffff");
    b(x + 1, y + 1, 3, 2, "#85ddff");
    b(x + 12, y + 1, 2, 3, "#85ddff");
    return;
  }
  const top = game.tile(col, row - 1) !== ICE;
  const thin = thinIce(game, col, row);
  const seed = (col * 7 + row * 17) % 13;
  const key = seed + (top ? 16 : 0) + (thin ? 32 : 0);
  if (!frozenTiles.has(key)) {
    const ice = oq(16, 16), { box: b, line } = X(ice);
    b(0, 0, 16, 16, thin ? "#496d9d" : "#2b73a9");
    for (let i = 0; i < 16; i++) {
      const v = (i + seed) % 16;
      b(i, v >> 1, 1, 9, "#3f9bc6");
      b(i, (v >> 1) + 1, 1, 3, "#52aed2");
    }
    // Vary the width of the highlights. A wide lens of ice can span
    // dozens of tiles, and aligned glints make an accidental grid.
    const offset = (seed * 7) % 14;
    for (const u of [offset - 4, offset, offset + 15])
      line(u, 0, u - 11, 15, "#d5ffff50", u === offset ? 1 : 2 + seed % 3);
    b(seed, 9, 2, 2, "#97eafb");
    b(seed + 2, 6, 1, 1, "#d4ffff");
    if (top) {
      b(0, 0, 16, 3, "#8ae6f3");
      b(0, 0, 16, 1, "#eeffff");
      b(seed, 0, 4, 4, "#d1ffff");
    }
    if (thin) {
      b(0, 14, 16, 2, "#a2daf3");
      line(11, 2, 7, 7, "#23528b");
      line(7, 7, 9, 9, "#23528b");
      line(9, 9, 4, 14, "#23528b");
    }
    frozenTiles.set(key, ice.canvas);
  }
  ctx.drawImage(frozenTiles.get(key), x, y);
  const load = game.weakIce?.get(row * game.cols + col) ?? 0;
  if (load >= 45) {
    const { line } = X(ctx);
    for (const s of [1, -1]) {
      line(x + 8, y + 7, x + 8 + s * 6, y + 2, BA, 2);
      if (load >= 135) line(x + 7, y + 6, x + 7 + s * 7, y + 13, BA, 2);
    }
  }
}

// Paint each room facing the direction of travel. Mirror the lettering back
// independently, including labels on the controller and the gauge.
const frostShells = new WeakMap();
function frostLabel(ctx, room, x, y, text, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(room.dir, 1);
  returnLettering(ctx, 0, 0, text, colour);
  ctx.restore();
}

function frostDuct(ctx, x, y, length, vertical = false) {
  const b = X(ctx).box;
  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.transform(0, 1, 1, 0, 0, 0);
  b(0, -5, length, 11, BA);
  b(0, -4, length, 9, "#174b91");
  b(0, -3, length, 5, "#278dd4");
  b(0, -3, length, 2, "#79ddff");
  b(0, 3, length, 1, "#2759a7");
  for (let i = 5; i < length - 4; i += 28) {
    b(i - 1, -6, 6, 13, BA);
    b(i, -5, 4, 11, "#41618b");
    b(i, -5, 4, 3, "#b2cbdb");
    b(i, 2, 4, 2, "#7098bd");
  }
  ctx.restore();
}

function frostPersonnel(ctx, room, ticks = -1) {
  const { box: b, line, glow } = X(ctx);
  // The press closest to the clock answers first in either orientation.
  for (let i = 0; i < 4; i++) {
    const x = 278 + 27 * i;
    const age = ticks - pressAnswers[3 - i], awake = age >= 0;
    const stir = awake && age < 88 && !signalMotion.matches
      ? Math.round(4 * Math.sin(age * Math.PI / 88)) : 0;
    const skin = ["#dcab93", "#e08869", "#ba8259", "#edbc94"][i];
    const coat = ["#9789bc", "#409292", "#b8767e", "#5994b7"][i];
    b(x - 13, -91, 26, 83, BA);
    b(x - 12, -90, 24, 81, "#48637a");
    b(x - 10, -85, 20, 66, "#10273e");
    b(x - 9, -84, 18, 61, "#194358");
    b(x - 8, -79, 16, 51, awake ? "#7e4749" : "#20596b");
    for (const dir of [-1, 1]) {
      b(x + dir * 4 - 2, -42, 5, 16, "#142337");
      b(x + dir * 4 - 3, -29, 6, 4, BA);
      b(x + dir * 7 - 1, -55 - stir, 3, 11, coat);
      b(x + dir * 7 - 1, -44 - stir, 3, 3, skin);
    }
    const y = -68 + (i % 3) * 2 - (awake ? 2 : 0) - stir;
    b(x - 6, y, 12, 12, BA);
    b(x - 5, y + 3, 10, 9, skin);
    b(x - 6, y, 12, 4, ["#4c4557", "#965b36", "#342c40", "#95a9ab"][i]);
    b(x - 6, y + 3, 2, 3, "#583c50");
    b(x + 4, y + 3, 2, 3, "#583c50");
    for (const dx of [-4, 2]) {
      if (awake) b(x + dx, y + 6, 3, 3, "#fff9db");
      b(x + dx + (awake ? 1 : 0), y + 7, awake ? 1 : 3, awake ? 2 : 1, BA);
    }
    b(x - 1, y + 10, 3, 1, "#583c50");
    b(x - 6, y + 12, 13, -39 - y - 12, coat);
    b(x - 6, y + 12, 13, 2, "#c0916d");
    b(x, y + 14, 1, 8, "#263e51");
    b(x - 4, y + 16, 3, 2, "#9cbebe");
    b(x - 10, -85, 20, 64, "#74ecf71d");
    b(x - 9, -83, 2, 59, "#a2efff8d");
    line(x - 7, -47, x + 7, -61, "#d0ffff42", 2);
    line(x - 7, -43, x + 7, -57, "#ddffff66");
    b(x - 7, -88, 14, 2, awake ? "#ff8a68" : "#a8fffa");
    b(x - 8, -17, 16, 5, BA);
    b(x - 6, -16, awake ? 12 : 4, 2, awake ? "#ffb059" : "#e67662");
    glow(x, -82, 23, awake ? "#ff6d595c" : "#60f5ff59");
  }
  b(373, -76, 30, 75, BA);
  b(375, -74, 26, 71, "#8d5943");
  b(377, -72, 22, 43, "#d19962");
  b(377, -27, 22, 8, BA);
  b(379, -26, 18, 2, "#cc7344");
  b(380, -16, 16, 7, "#673e38");
  for (const [r, ink] of [[12, BA], [10, "#ffd8a1"], [9, "#f5eac5"]])
    XE(ctx, 388, -58, r, r, ink);
  for (const d of [-8, 8]) {
    b(388 + d, -59, 1, 3, "#633d43");
    b(387, -58 + d, 3, 1, "#633d43");
  }
  line(388, -58, 384, -63, BA);
  line(388, -58, 393, -62, BA);
  b(382, -38, 12, 4, "#ffeec2");
  b(265, -110, 70, 16, BA);
  b(267, -108, 66, 12, "#1c344b");
  frostLabel(ctx, room, 300, -105, "OFF SHIFT", "#c5e1ea");
}

function drawPunchRack(ctx, room, ticks) {
  const { box: b, glow } = X(ctx);
  const fixed = signalMotion.matches;
  // The shutter slides over OFF SHIFT. Its four slots line up with the
  // workers. The clock's own gold card stands outside the rack.
  const travel = fixed ? 1 : Gq((ticks - 42) / 123, 0, 1);
  const rack = Math.round(113 * travel * travel * (3 - 2 * travel));
  if (rack) {
    b(374 - rack, -117, rack, 25, BA);
    b(375 - rack, -116, rack - 1, 23, "#465673");
    for (let i = 0; i < 4; i++) {
      const x = 279 + 27 * i + 113 - rack;
      if (x + 12 > 374) continue;
      b(x - 13, -115, 26, 22, "#1a273e");
      b(x - 10, -110, 20, 3, BA);
      b(x - 10, -107, 20, 1, "#47596d");
    }
    b(375 - rack, -116, rack - 1, 2, "#b2cbdb");
    b(375 - rack, -95, rack - 1, 2, "#627c9a");
    b(374 - rack, -116, 5, 23, "#778faa");
    for (let i = 3; i < rack; i += 9) b(374 - i, -116, 2, 1, "#2c3548");
  }
  for (let n = -1; n < 4; n++) {
    const age = ticks - (n < 0 ? 0 : pressAnswers[n]);
    if (age < 0) continue;
    const gold = n < 0, x = gold ? 388 : 359 - n * 27;
    const feed = fixed ? 0 : Math.round(14 * Math.max(0, 1 - age / 27) ** 2);
    const y = (gold ? -104 : -113) + (gold ? feed : -feed);
    if (gold) {
      b(373, -83, 30, 8, BA);
      b(374, -81, 28, 4, "#c98e52");
    }
    b(x - 13, y, 26, 20, BA);
    b(x - 12, y + 1, 24, 18, gold ? "#ffbe48" : "#a92e32");
    b(x - 12, y + 1, 24, 2, gold ? "#ffed99" : "#ff7652");
    b(x - 12, y + 14, 24, 1, gold ? "#c5792a" : "#ec5640");
    for (const dx of [-10, -7, -4, 3, 7, 9]) b(x + dx, y + 16, 1, 2, BA);
    frostLabel(ctx, room, x, y + 5, "0471", gold ? "#3d2423" : "#fff3c9");
    b(x - 5, y - 2, 10, 4, BA);
    b(x - 4, y - 1, 8, 2, "#aabeca");
    if (!fixed && age < 40) glow(x, y + 9, 43 - age, gold ? "#ffe06063" : "#ff472459");
  }
}

function frostShell(room) {
  if (frostShells.has(room)) return frostShells.get(room);
  const ctx = oq(480, 272), { box: b, line, glow } = X(ctx), rand = LA(126 + room.id);
  const light = ["#ff995f", "#62e9ff", "#baabff"][room.id];
  const stripe = ["#8b4c39", "#235980", "#534877"][room.id];
  ctx.translate(72, 192);
  // Riveted, insulated walls with three recessed observation ports.
  for (let j = -4; j <= 25; j++) {
    const x = j * Y - 8;
    const roof = room.id === 1 && j >= 5 && j <= 21 ? -192 : -144;
    const bay = j >= 6 && j <= 14;
    b(x, roof, 16, -roof, "#101a2d");
    b(x + 1, roof + 3, 15, -roof - 5, "#24394e");
    b(x + 1, roof + 3, 1, -roof - 5, "#456078");
    b(x + 1, -43, 15, 9, stripe);
    b(x + 1, -45, 15, 1, "#74909c");
    for (let i = 0; i < 12; i++)
      b(x + rand(12), roof + 7 + rand(-roof - 37), 1 + rand(3), 9 + rand(17), "#10172634");
    for (const v of [roof + 15, -60, -26, -8]) {
      b(x + 2, v, 2, 3, BA);
      b(x + 2, v, 2, 1, "#7086a3");
    }
    b(x, roof, 16, 10, BA);
    b(x, roof + 2, 16, 4, "#50657e");
    b(x, roof + 2, 16, 1, "#809fb5");
    b(x, -6, 16, 5, BA);
    if (bay) {
      b(x + 3, -95, 10, 84, "#142638");
      b(x + 4, -93, 1, 78, "#346178");
      b(x, 0, 16, 64, "#122941");
      b(x, 0, 2, 64, "#244563");
      for (let u = 4; u < 64; u += 16) b(x + 4, u, 8, 2, "#1c3951");
    }
    drawSplitIcicles(ctx, x, roof + 9, j + 50);
  }
  for (const x of [-59, 80, 240, 397]) {
    b(x - 5, -136, 11, 135, BA);
    b(x - 3, -134, 7, 132, "#465e74");
    b(x - 2, -132, 2, 132, "#64869b");
    for (let y = -110; y < 0; y += 52) b(x - 5, y, 11, 4, "#17263c");
  }
  for (const x of [-29, 147, 287, 380]) {
    b(x - 15, -137, 30, 7, BA);
    b(x - 12, -133, 24, 3, "#b5fdff");
    glow(x, -129, 55, "#88e6fc61");
  }
  frostDuct(ctx, 0, -26, 46);
  frostDuct(ctx, 45, -123, 92, true);
  frostDuct(ctx, 41, -123, 317);
  frostDuct(ctx, 352, -120, 26, true);
  // A ruler on the back of the sump remains visible through real water.
  for (const x of [91, 222]) {
    b(x, 0, 7, 64, BA);
    for (let j = 0; j < 16; j++) b(x + 1, 4 * j, j % 4 ? 2 : 5, 1, YE);
  }
  for (let i = 0; i < 3; i++) {
    const x = 112 + i * 48;
    b(x - 20, -93, 41, 74, BA);
    b(x - 18, -91, 37, 70, "#446276");
    b(x - 16, -89, 33, 66, "#0b172b");
    for (let j = 0; j < 16; j++) {
      b(x - 14, -86 + j * 4, 29, 2, j % 4 ? "#34607b" : "#254057");
      b(x - 14, -86 + j * 4, 19, 1, "#40778a");
    }
    b(x - 1, -88, 3, 64, BA);
    b(x + 1, -88, 1, 64, "#71899b");
    b(x - 16, -18, 33, 7, "#0b172b");
    for (let d = -15; d < 15; d += 8)
      line(x + d, -14, x + d + 2, -17, stripe, 3);
  }
  // Enamel department badge in the grille, with a different pictogram
  // for the heating coils, the coolant lift, and personnel storage.
  for (const [r, ink] of [[17, BA], [15, light], [14, stripe], [12, "#182939"]])
    XE(ctx, 160, -56, r, r, ink);
  if (!room.id) {
    for (const x of [154, 160, 166])
      for (let u = -7; u <= 6; u++) b(x + 1.4 * Math.sin(u / 2), u - 56, 2, 1, light);
  } else if (room.id === 1) {
    for (let i = 0; i < 6; i++) {
      const theta = i * Math.PI / 3;
      const dx = Math.round(9 * Math.sin(theta)), dy = Math.round(9 * Math.cos(theta));
      line(160, -56, 160 + dx, -56 + dy, light);
      for (const s of [-1, 1])
        line(160 + dx * 0.6, -56 + dy * 0.6, 160 + dx * 0.8 - s * dy * 0.3,
          -56 + dy * 0.8 + s * dx * 0.3, light);
    }
  } else {
    XE(ctx, 160, -60, 4, 4, light);
    b(154, -54, 13, 5, light);
    b(152, -52, 17, 3, light);
  }
  glow(160, -56, 44, light + "25");
  for (let i = 0; i < 7; i++) {
    const x = -46 + i * 57;
    for (let u = 0; u < 55; u++) {
      const drop = Math.floor(Math.sin(u * Math.PI / 54) * (8 + 5 * (i % 3)));
      b(x + u, -115 + drop, 1, 3, BA);
      b(x + u, -115 + drop, 1, 1, "#7492a1");
    }
  }
  if (room.id === 2) frostPersonnel(ctx, room);
  else {
    // Tall buffer vessels and external pressure glasses.
    for (const x of [276, 310, 383]) {
      for (const y of [-83, -20]) XE(ctx, x, y, 14, 8, BA);
      b(x - 14, -83, 29, 64, BA);
      for (const [dx, w, c] of [[-12, 25, stripe], [-9, 5, "#adcbe94d"], [7, 4, "#10172b66"]])
        b(x + dx, -83, w, 64, c);
      for (const y of [-74, -33]) {
        b(x - 14, y, 29, 6, BA);
        b(x - 14, y + 1, 29, 2, "#5e7b90");
      }
      b(x - 3, -62, 7, 24, BA);
      b(x - 2, -56, 5, 16, light);
      b(x - 1, -55, 1, 15, "#fffdb6");
      for (const d of [-10, 7]) b(x + d, -14, 4, 14, "#101b2c");
    }
    for (const d of [-12, 12]) b(352 + d, -112, 2, 112, "#c39364");
    for (const [r, colour] of [[12, BA], [10, YE], [8, BA], [5, FV], [2, BA]])
      XE(ctx, 352, -88, r, r, colour);
  }
  if (room.id === 1) {
    // Overhead travelling crane over the stranded case.
    for (let j = 0; j < 12; j++) {
      line(92 + j * 20, -181, 102 + j * 20, -167, BA, 3);
      line(102 + j * 20, -167, 112 + j * 20, -181, BA, 3);
    }
    for (const y of [-182, -167]) b(88, y, 248, 4, "#6488a3");
    b(252, -166, 40, 13, BA);
    b(254, -164, 36, 7, "#bf7539");
    for (const d of [-6, 6]) b(271 + d, -153, 2, 72, "#95aeba");
    glow(272, -80, 39, "#ffb4486d");
  }
  // Heat exchanger below the clockwork controller.
  b(12, -85, 61, 84, BA);
  b(14, -83, 57, 78, "#43536a");
  for (let i = 0; i < 6; i++) b(17, -38 + i * 6, 51, 3, "#1b2b41");
  for (const x of [15, 65]) b(x, -81, 3, 76, "#80979c");
  for (const x of [25, 61]) {
    b(x - 3, -80, 7, 48, BA);
    b(x - 2, -79, 2, 46, "#cf8255");
  }
  b(68, -126, 184, 28, BA);
  b(69, -125, 182, 26, "#7398ae");
  b(71, -123, 178, 22, "#0c2032");
  b(73, -121, 51, 18, light);
  frostLabel(ctx, room, 98, -115, (room.y - t) + " M", BA);
  frostLabel(ctx, room, 186, -115, room.name.toUpperCase(), "#ecfffa");
  for (const dx of [72, 246]) b(dx, -103, 2, 2, "#a7b3bd");
  frostShells.set(room, ctx.canvas);
  return ctx.canvas;
}

function drawPlantController(ctx, room, seconds, frost) {
  const { box: b, line, glow } = X(ctx);
  const mode = room.mode ?? room.next;
  const hot = mode === "heat", colour = hot ? "#ff9c4a" : "#6aeaff";
  const progress = room.mode ? room.ticks / 720 : 0;
  const spun = signalMotion.matches ? 0 : room.mode ? progress * (hot ? 36 : -24) : seconds * 0.6;
  // The drive coupling turns behind a bright enamel handwheel.
  const circle = (x, y, r, c) => XE(ctx, x, y, r, r, c);
  for (const [radius, ink] of [[15, BA], [13, "#8ea3b8"], [11, "#30465e"], [10, BA]])
    circle(26, -48, radius, ink);
  for (let i = 0; i < 6; i++) {
    const theta = spun + i * Math.PI / 3;
    line(25, -49, 25 + Math.round(8 * Math.cos(theta)), -49 + Math.round(8 * Math.sin(theta)), "#7296aa", 3);
  }
  circle(26, -48, 4, "#21314b");
  circle(26, -48, 2, "#c8cfca");
  b(46, -62, 16, 25, BA);
  for (let i = 0; i < 6; i++) b(48, -42 - 3 * i, 12, 2, i <= progress * 6 ? colour : "#25425a");
  for (const [radius, ink] of [[16, BA], [14, "#af5336"], [13, "#ffd06d"], [12, colour], [10, BA]])
    circle(48, -19, radius, ink);
  for (let j = 0; j < 5; j++) {
    const theta = j * Math.PI * 0.4 + (signalMotion.matches ? 0 : progress * (hot ? 4 : -4) * Math.PI);
    line(47, -20, 47 + Math.round(11 * Math.cos(theta)), -20 + Math.round(11 * Math.sin(theta)), colour, 3);
  }
  circle(48, -19, 5, "#a45334");
  circle(48, -19, 3, gg);
  circle(48, -19, 1, BA);
  b(18, -80, 52, 16, BA);
  b(21, -77, 3, 10, room.restored ? "#79ffcb" : "#ff8764");
  frostLabel(ctx, room, 46, -76, mode.toUpperCase(), colour);
  glow(49, -19, 32, colour + "4f");
  if (room.mode) {
    b(16, -92, 56, 6, BA);
    for (let j = 0; j < 13; j++)
      b(19 + 4 * j, -90, 3, 2, j <= 13 * progress ? colour : "#45647c");
    const x = 96 + 16 * Math.min(frostFront(room), frostColumns(room) - 1);
    glow(x, -6, 48, colour + "9c");
    for (let i = 0; i < 18; i++) {
      const v = ((signalMotion.matches ? 0 : seconds * 36) + i * 7) % 46;
      b(x + 5 * Math.sin(i + v * 0.18), -v, 2, 2, colour + "ae");
    }
  }
  if (room.id === 2) {
    const ticks = frost?.punch >= 0 ? frost.punch : frost?.punched ? 840 : -1;
    if (ticks >= 0) {
      frostPersonnel(ctx, room, ticks);
      drawPunchRack(ctx, room, ticks);
    }
    const angle = ticks < 0 ? seconds * Math.PI / 30 : 0;
    line(388, -58, 388 + room.dir * Math.round(8 * Math.sin(angle)),
      -58 - Math.round(8 * Math.cos(angle)), "#ba332c");
    if (ticks >= 0) return;
  }
  // The hatch warning hangs above the deck, clear of the service ladder.
  const level = room.id === 2 ? -115 : -66;
  b(342, level, 21, 22, BA);
  for (const d of [-1, 1]) for (const offset of [4, 11])
    line(351 + d * 6, level + offset, 351, level + offset + 5, YE, 3);
  glow(352, level + 9, 20, "#ffaf364e");
}

function drawRefrigeration(ctx, game, seconds, left, top, width, height) {
  const time = signalMotion.matches ? 0 : seconds;
  for (const room of game.network.plants) {
    const x = (room.x + 0.5) * Y, y = room.y * Y;
    if (y + 80 < top || y - 192 >= top + height ||
        x + 408 < left || x - 408 >= left + width) continue;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(room.dir, 1);
    ctx.drawImage(frostShell(room), -72, -192);
    drawPlantController(ctx, room, time, game.network.frost);
    ctx.restore();
  }
}

function blindFlange(ctx, x, y, game) {
  const { box: b, line, glow } = X(ctx);
  ctx.save();
  ctx.translate(x, y);
  glow(0, -10, 78, "#ff9e3540");
  b(-46, 20, 92, 4, "#314459");
  b(-26, -10, 52, 34, BA);
  for (const dx of [-24, 21]) {
    b(dx, -28, 4, 51, "#9a6849");
    b(dx, -26, 1, 48, YE);
  }
  for (const [r, ink] of [[24, BA], [22, "#af7754"], [21, "#e29c5c"], [19, "#985236"],
     [16, "#4b3642"], [14, BA], [13, "#56718b"], [12, "#314761"]])
    XE(ctx, 0, 0, r, r, ink);
  for (let j = 0; j < 10; j++) {
    const a = 2 * Math.PI * j / 10;
    const dx = Math.round(18 * Math.cos(a)), dy = Math.round(18 * Math.sin(a));
    b(dx - 2, dy - 1, 5, 5, BA);
    b(dx - 1, dy - 1, 3, 3, WV);
    b(dx - 1, dy - 1, 3, 1, "#f5ecd0");
  }
  line(-7, 4, 3, -6, "#496886", 2);
  line(-2, 7, 7, -2, "#496886");
  b(-42, -50, 84, 19, BA);
  b(-41, -49, 82, 17, "#d69251");
  b(-39, -47, 78, 13, "#142139");
  returnLettering(ctx, 0, -44, "2500 M", gg);
  for (const dx of [-33, 30]) b(dx, -42, 3, 3, YE);
  glow(0, -42, 47, "#ffc4654d");
  const frost = game.network.frost;
  if (frost?.listen >= 0 || frost?.listened) {
    const ticks = frost.listen >= 0 ? frost.listen : 384;
    // A brass listening patch catches the light with each knock. Leave
    // three polished studs on the bracket after the last reply.
    for (const [r, ink] of [[13, "#a75728"], [12, "#d59845"], [11, "#8d5427"]])
      XE(ctx, 0, 0, r, r, ink);
    line(-8, 0, 0, -8, "#ffcd76", 2);
    line(-6, 4, 4, -6, "#e89f51");
    for (let i = 0; i < 3; i++) {
      const dx = (i - 1) * 7, age = ticks - pipeAnswers[i];
      b(dx - 2, -2, 5, 5, "#4c2b24");
      b(dx - 1, -1, 3, 3, age >= 0 ? "#fff3a0" : "#b67844");
      if (age < 0 || age > 46 || signalMotion.matches) continue;
      ctx.save();
      ctx.globalAlpha = 1 - age / 46;
      glow(0, 0, 40, "#ffd460ae");
      for (let j = 0; j < 72; j++) {
        const theta = Math.PI * j / 36, r = 21 + age / 2;
        b(Math.cos(theta) * r, Math.sin(theta) * r, 2, 2, "#ffde7f");
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

// Pipe traces on scanned solids are narrower than the exposed coolant pipe.
// Leave both the ladder rungs and the striped hatch in front of the route.
function drawFrostPipe(ctx, game, left, top, width, height) {
  const { box: b, line, glow } = X(ctx);
  const plants = game.network.plants;
  const phase = signalMotion.matches ? 24 : Math.floor(game.clock * 30) % 48;
  for (const { x1, y1, x2, y2 } of refrigerationPipe(plants)) {
    const dx = Math.sign(x2 - x1), dy = Math.sign(y2 - y1);
    const length = Math.abs(x2 - x1) + Math.abs(y2 - y1);
    for (let n = 0; n <= length; n++) {
      const col = x1 + n * dx, row = y1 + n * dy;
      const x = col * Y, y = row * Y;
      if (x + 16 < left || x > left + width || y + 32 < top || y > top + height) continue;
      const tile = game.tile(col, row);
      if (tile === RETURN_HATCH || tile === iV || game.construction.at(col, row)) continue;
      if (tile && !game.discovered.has(row * game.cols + col)) continue;
      if (tile) {
        for (const k of [1, 9]) {
          b(x + (dx ? k : 6), y + (dx ? 6 : k), dx ? 6 : 4, dx ? 4 : 6, "#081633");
          b(x + (dx ? k : 7), y + (dx ? 7 : k), dx ? 6 : 2, dx ? 2 : 6,
            n % 4 === 0 ? YE : "#63d9ff");
        }
      } else {
        frostDuct(ctx, x + (dy ? 8 : 0), y + (dx ? 8 : 0), 16, !!dy);
        // Each travelling collar spans its tile boundary as the fluid advances.
        for (let k = 0; k < Y; k++) {
          const i = (n * Y + k + 48 - phase) % 48;
          if (i > 5) continue;
          const at = dx < 0 ? Y - 1 - k : k;
          const metal = [BA, "#677e9b", "#fff4aa", "#ffae38", "#b56122", BA][i];
          b(x + (dx ? at : 1), y + (dx ? 1 : at), dx ? 1 : 14, dx ? 14 : 1, metal);
        }
        if (n % 5 === 2) {
          b(x + 1, y + 1, 14, 14, BA);
          b(x + 2, y + 2, 12, 12, "#aa6630");
          b(x + 2, y + 2, 12, 8, "#ffb53b");
          if (dx) {
            b(x + 4, y - 9, 2, 12, "#b47435");
            b(x + 11, y - 9, 2, 12, "#b47435");
          }
          for (const d of [-1, 1])
            line(x + 7 - dx * 3 + dy * d * 3, y + 7 - dy * 3 + dx * d * 3,
              x + 7 + dx * 2, y + 7 + dy * 2, BA, 2);
          glow(x + 8, y + 8, 18, "#ffb85440");
        }
      }
    }
  }
  const last = plants[2], x = (last.hatch + 4.5) * Y, y = (last.end - 1.5) * Y;
  if (x + 46 > left && x - 46 < left + width && y + 24 > top && y - 52 < top + height)
    blindFlange(ctx, x, y, game);
}
