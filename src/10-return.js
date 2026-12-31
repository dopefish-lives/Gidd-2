// The return stations use the same wall bays and locker states as LIVE-A.
// Machinery is drawn about the centre of the floor. Cache only the fixed parts.
const returnShells = new WeakMap();
function returnLettering(ctx, x, y, text, colour, scale = 1) {
  const { box } = X(ctx);
  x -= Math.floor((text.length * 6 - 1) * scale / 2);
  for (const letter of text) {
    const glyph = letter === "2" ? [98, 81, 73, 73, 70] : channelFont[letter];
    glyph.forEach((column, i) => {
      for (let j = 0; j < 7; j++)
        if (column & (1 << j)) box(x + i * scale, y + j * scale, scale, scale, colour);
    });
    x += 6 * scale;
  }
}

function drawReturnTile(ctx, tileID, col, row) {
  const { box: b } = X(ctx), x = col * Y, y = row * Y;
  b(x, y, 16, 16, BA);
  if (tileID === RETURN_HATCH) {
    b(x, y, 16, 1, "#ffe493");
    b(x + 1, y + 1, 14, 14, "#201d28");
    for (let i = 0; i < 14; i++)
      for (let j = 0; j < 14; j++)
        if ((i + j) % 8 < 4)
          b(x + i + 1, y + j + 1, 1, 1, j > 10 ? "#bd6d30" : "#ffbc3d");
    b(x + 3, y + 4, 10, 7, BA);
    b(x + 4, y + 5, 8, 2, gg);
    b(x + 4, y + 7, 2, 2, YE);
    b(x + 10, y + 7, 2, 2, YE);
    return;
  }
  b(x, y + 1, 15, 13, "#40445a");
  b(x, y + 1, 14, 1, "#8392a5");
  b(x, y + 3, 15, 1, "#24273b");
  b(x, y + 11, 15, 2, "#292838");
  b(x, y + 13, 14, 1, FV);
  b(x + 1, y + 5, 12, 5, BA);
  b(x + 2, y + 6, 10, 3, "#2c2d43");
  if ((col + row) % 3 === 0) b(x + 5, y + 7, 5, 1, "#ad7ddd");
  for (const dx of [2, 11]) {
    b(x + dx, y + 4, 2, 7, "#585d71");
    b(x + dx, y + 5, 2, 2, BA);
    b(x + dx, y + 5, 2, 1, WV);
  }
}

function drawReturnLead(ctx, lead, seconds, buried) {
  const { box: b, line } = X(ctx), x = lead.x * Y, y = lead.y * Y + 10;
  if (buried) {
    for (const offset of [1, 9]) {
      b(x + offset, y - 2, 6, 4, "#231231bb");
      b(x + offset, y - 1, 6, 2, "#ba65f1");
      b(x + offset, y - 1, 6, 1, "#f7baff");
    }
  } else {
    b(x, y - 4, Y, 8, BA);
    b(x, y - 3, Y, 6, "#512a76");
    b(x, y - 2, Y, 3, "#914ad8");
    b(x, y - 2, Y, 1, "#eba9ff");
    b(x, y + 2, Y, 1, "#7d45bd");
    b(x + 1, y - 5, 4, 10, BA);
    b(x + 2, y - 4, 2, 8, FV);
    b(x + 2, y - 3, 2, 2, WV);
  }
  if (lead.x % 3 === 0) {
    const active = !signalMotion.matches &&
      (Math.floor(seconds * 6) - lead.x * lead.dir) % 12 === 0;
    b(x + 4, y - 5, 10, 10, BA);
    for (const sign of [-1, 1])
      line(x + 8 - lead.dir * 2, y - 1 + sign * 3, x + 8 + lead.dir * 2,
        y - 1, active ? "#ffffff" : "#df98ff", 2);
  }
}

function returnShell(room) {
  const w = room.w * Y, h = room.h * Y, ctx = oq(w, h);
  const { box: b, line, glow } = X(ctx), random = LA(room.x * 17 + room.y);
  const [panel, edge, stripe, lamp] = {
    time: ["#402f36", "#74504a", "#99573b", "#ffba62"],
    air: ["#2d303c", "#525063", "#934434", "#ff9348"],
    cold: ["#193242", "#345669", "#267785", "#79eaff"],
  }[room.kind];
  ctx.translate(w / 2, h);
  b(-w / 2, -h, w, h, BA);
  for (let x = 1 - w / 2; x < w / 2; x += Y) {
    b(x, -h + 8, 15, h - 11, panel);
    b(x, -h + 8, 1, h - 11, edge);
    b(x, -35, 15, 5, stripe);
    b(x, -28, 15, 1, edge);
    for (const y of [-96, -68, -38, -25, -6]) {
      b(x + 2, y, 1, 2, BA);
      b(x + 2, y, 1, 1, FV);
    }
    for (let j = 0; j < 8; j++)
      b(x + random(11), random(86) - 98, 1 + random(4), 2 + random(11), "#120e222e");
    b(x + 2, -h + 2, 15, 4, edge);
    b(x, -h + 2, 16, 1, FV);
    b(x + 3, -h + 3, 2, 1, WV);
  }
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.scale(dir, 1);
    // Bolt the violet feeder into the lintel at the mouth of each gallery.
    b(161, -103, 6, 102, BA);
    b(162, -102, 3, 99, edge);
    b(164, -101, 1, 98, WV);
    line(130, -101, 160, -65, BA, 5);
    line(132, -100, 161, -65, FV, 2);
    b(152, -77, 9, 59, BA);
    b(154, -74, 5, 54, "#7039a2");
    b(157, -74, 1, 54, "#d18bff");
    b(156, -26, 12, 8, BA);
    b(155, -25, 13, 6, "#8947ba");
    b(156, -24, 12, 1, "#eba9ff");
    for (let y = -71; y <= -29; y += 14) {
      b(151, y, 11, 4, BA);
      b(152, y, 9, 2, FV);
      b(154, y, 2, 1, WV);
    }
    for (let i = 0; i < 88; i++) {
      const drop = Math.floor(Math.sin(i * Math.PI / 88) * (dir === 1 ? 12 : 7));
      b(69 + i, -78 + drop, 1, 3, BA);
      b(69 + i, -78 + drop, 1, 1, "#a069cf");
    }
    b(67, -69, 26, 7, BA);
    b(69, -68, 22, 2, FV);
    b(70, -65, 20, 2, gg);
    glow(80, -61, 43, lamp + "72");
    // Vertical hoist cables lead the eye down to the removable striped hatch.
    if (dir === room.dir) {
      for (const x of [100, 122]) {
        b(x, -99, 3, 98, BA);
        b(x + 1, -97, 1, 94, "#9d7751");
      }
      for (const [r, c] of [[13, BA], [11, "#926040"], [10, YE], [9, BA], [7, FV], [6, BA]])
        XE(ctx, 112, -81, r, r, c);
      for (const dy of [-5, 5]) line(107, -81 + dy, 117, -81 - dy, FV, 2);
      XE(ctx, 112, -81, 3, 3, WV);
      XE(ctx, 112, -81, 1, 1, BA);
      b(103, -56, 19, 23, BA);
      b(105, -54, 15, 19, "#533639");
      for (const y of [-52, -45]) {
        line(106, y, 112, y + 5, YE, 2);
        line(112, y + 5, 117, y, YE, 2);
      }
      glow(112, -39, 20, "#ffbd4733");
    } else {
      b(97, -94, 44, 16, BA);
      b(98, -93, 42, 14, edge);
      b(99, -92, 40, 12, "#1f1930");
      b(105, -56, 30, 55, BA);
      for (let j = 0; j < 6; j++) {
        const y = -54 + j * 9;
        b(107, y, 26, 7, edge);
        b(107, y, 26, 1, FV);
        b(112, y + 2, 10, 3, BA);
        b(113, y + 3, 6, 1, j === 0 ? lamp : WV);
        b(128, y + 2, 2, 2, BA);
      }
    }
    ctx.restore();
  }
  returnLettering(ctx, -119 * room.dir, -89, "LIVE-D", "#dfb8ff");
  b(-68, -98, 136, 22, BA);
  b(-67, -97, 134, 19, WV);
  b(-66, -96, 132, 17, "#312937");
  b(-64, -94, 30, 13, lamp);
  returnLettering(ctx, -49, -91, wC(room), BA);
  returnLettering(ctx, 15, -91, eE[room.kind].toUpperCase(), "#fff3cf");
  for (const y of [-95, -82]) b(62, y, 2, 2, FV);
  glow(0, -89, 84, lamp + "1e");
  if (room.kind === "time") returnOffice(ctx);
  if (room.kind === "air") returnVents(ctx);
  if (room.kind === "cold") returnCooler(ctx, random);
  returnShells.set(room, ctx.canvas);
  return ctx.canvas;
}

function returnOffice(ctx) {
  const { box: b, line, glow } = X(ctx);
  // A pigeonhole rack, a stopped wall clock, and a single, well-used punch.
  b(-62, -72, 39, 43, BA);
  b(-60, -70, 35, 38, "#a3633e");
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      const x = -59 + i * 8, y = -68 + j * 7;
      b(x, y, 7, 6, "#30212a");
      if ((3 * i + j) % 4) {
        b(x + 1, y + 1, 5, 5, j % 3 ? "#c39765" : "#dfbc79");
        b(x + 2, y + 2, 1, 1, "#a54b37");
      }
      b(x, y + 4, 7, 2, "#644039");
    }
  for (const [r, c] of [[15, BA], [13, "#af7140"], [12, BA], [11, "#ffda8b"]])
    XE(ctx, -5, -57, r, r, c);
  for (let i = 0; i < 12; i++)
    b(-5 + 9 * Math.sin(i * Math.PI / 6), -57 + 9 * Math.cos(i * Math.PI / 6), 1, 2, BA);
  line(-5, -57, -3, -64, BA);
  line(-5, -57, -10, -59, BA, 2);
  b(-6, -58, 3, 3, "#a34526");
  b(-61, -22, 122, 22, BA);
  b(-60, -21, 120, 4, "#935133");
  b(-60, -21, 119, 1, "#e29c5d");
  for (const x of [-58, 34])
    for (const y of [-15, -8]) {
      b(x, y, 24, 6, "#67413a");
      b(x, y, 24, 1, "#b27447");
      b(x + 8, y + 2, 8, 2, BA);
      b(x + 9, y + 2, 6, 1, YE);
    }
  for (let j = 0; j < 4; j++) {
    b(37 + j % 2, -24 - 3 * j, 19, 3, "#813f2e");
    b(39 + j % 2, -23 - 3 * j, 17, 1, "#e3c585");
  }
  // Bent green banker's lamp.
  line(-36, -24, -39, -33, BA, 3);
  line(-39, -33, -29, -39, BA, 3);
  line(-38, -33, -29, -39, "#be8754");
  b(-41, -24, 12, 2, BA);
  XE(ctx, -28, -35, 8, 5, "#21483f");
  b(-34, -38, 11, 1, "#7ebe82");
  b(-37, -34, 19, 2, "#123232");
  b(-35, -32, 15, 2, gg);
  glow(-27, -29, 22, "#ffb3498f");
  b(-23, -25, 16, 3, "#fae5a0");
  b(-21, -24, 11, 1, "#bd8d60");
  b(-8, -14, 3, 13, FV);
  b(-15, -2, 17, 2, BA);
  b(-19, -15, 24, 4, "#7e3b2c");
  b(-19, -25, 3, 12, BA);
  b(-23, -29, 19, 12, BA);
  b(-22, -28, 17, 8, "#99462e");
  b(-21, -28, 14, 1, "#cb6641");
  b(7, -47, 26, 25, BA);
  b(9, -45, 22, 20, "#5c6e71");
  b(10, -44, 20, 1, WV);
  b(11, -42, 18, 10, BA);
  b(13, -30, 14, 2, "#293648");
}

function returnVents(ctx) {
  const { box: b, glow } = X(ctx);
  for (const y of [-74, -12]) {
    b(-63, y, 126, 11, BA);
    b(-62, y + 1, 124, 9, "#7b3831");
    b(-62, y + 2, 124, 4, "#bd5d37");
    b(-62, y + 2, 124, 1, "#f59f52");
    for (let x = -60; x < 62; x += 23) {
      b(x, y, 5, 11, BA);
      b(x + 1, y + 1, 3, 9, FV);
      b(x + 2, y + 2, 1, 4, WV);
    }
  }
  for (const x of [-32, 32]) {
    glow(x, -38, 45, "#ff6d2d7a");
    for (const [r, c] of [[29, BA], [27, "#864635"], [26, "#e18347"], [25, "#5d3c3b"],
        [24, BA], [22, FV], [21, "#1a1b2b"]])
      XE(ctx, x, -38, r, r, c);
    for (let i = 0; i < 8; i++) {
      const theta = Math.PI * i / 4;
      b(x - 1 + 26 * Math.cos(theta), -39 + 26 * Math.sin(theta), 2, 2, BA);
    }
  }
  b(-4, -53, 9, 29, BA);
  for (let i = 0; i < 6; i++)
    b(-2, -29 - 4 * i, 5, 2, i < 4 ? "#fa9644" : "#742e31");
}

// All six blades repeat after a sixth of a turn. Reuse 24 native frames
// across both fans to avoid thousands of pixel draws per animation frame.
const returnRotors = [];
function returnRotor(rotation) {
  const phase = ((Math.round(rotation * 72 / Math.PI) % 24) + 24) % 24;
  if (returnRotors[phase]) return returnRotors[phase];
  const ctx = oq(45, 45), { box: b } = X(ctx), angle = phase * Math.PI / 72;
  ctx.translate(22, 22);
  for (let i = 0; i < 6; i++) {
    const a = angle + Math.PI * i / 3;
    for (let d = 4; d <= 18; d++) {
      const u = a + d * 0.022, r = d < 10 ? 2 : 3;
      XE(ctx, d * Math.cos(u), d * Math.sin(u), r, r, "#697382");
      b(d * Math.cos(u) - r * Math.sin(u), d * Math.sin(u) + r * Math.cos(u), 2, 1, WV);
    }
  }
  for (let y = -16; y <= 16; y += 4) {
    const r = Math.round(Math.sqrt(21 * 21 - y * y));
    b(-r, y, r * 2, 1, "#080d1a96");
  }
  for (const [r, c] of [[6, BA], [4, "#ae6842"], [2, YE]]) XE(ctx, 0, 0, r, r, c);
  returnRotors[phase] = ctx.canvas;
  return ctx.canvas;
}

function returnCooler(ctx, random) {
  const { box: b, line, glow } = X(ctx);
  b(-61, -65, 53, 60, BA);
  b(-59, -63, 49, 56, "#152b40");
  for (let i = 0; i < 7; i++) {
    const y = -60 + i * 7, x = i % 2 ? -56 : -16;
    b(-56, y, 43, 4, "#4791a7");
    b(-54, y, 38, 1, "#b2eafe");
    b(x, y, 3, 10, "#4791a7");
    b(x + 1, y + 2, 1, 7, "#b2eafe");
  }
  for (const x of [-49, -19]) b(x, -64, 3, 57, "#152431c0");
  // Receiver tank, sight glass, compressor, and relief valve.
  XE(ctx, 48, -54, 15, 12, BA);
  b(33, -54, 31, 51, BA);
  XE(ctx, 48, -54, 13, 10, "#387386");
  for (const [x, w, c] of [[35, 26, "#387386"], [39, 4, "#5facca"], [55, 6, "#295069"]])
    b(x, -54, w, 49, c);
  for (const y of [-52, -18]) {
    b(33, y, 31, 5, BA);
    b(34, y + 1, 29, 2, FV);
  }
  b(48, -45, 7, 23, BA);
  b(50, -43, 3, 18, "#216e79");
  b(50, -36, 3, 11, "#79eee5");
  line(27, -28, 27, -43, BA, 6);
  line(25, -44, 40, -44, BA, 6);
  line(27, -28, 27, -43, "#6692a1", 3);
  line(25, -44, 39, -44, WV, 3);
  b(21, -47, 8, 10, BA);
  b(22, -46, 6, 7, "#a44832");
  b(22, -45, 6, 2, "#ff9857");
  b(-4, -33, 38, 30, BA);
  b(-2, -31, 34, 25, "#355271");
  for (let x = 14; x < 31; x += 3) b(x, -25, 2, 16, "#142736");
  for (const [r, c] of [[8, BA], [6, "#d0efa8"]]) XE(ctx, 6, -21, r, r, c);
  line(6, -21, 3, -24, BA);
  glow(0, -55, 53, "#3bcdff48");
  for (const x of [-62, -31, 39]) {
    for (let i = 0; i < 23; i++) {
      const y = x === 39 ? -65 : -67, h = random(6) + 2;
      b(x + i, y, 1, h, "#69a9c5");
      b(x + i, y, 1, 2 + random(3), "#bceeff");
      if (random(5) === 0) b(x + i, y + 2, 1, h + 4, "#acf0ff");
    }
  }
  for (let i = 0; i < 48; i++)
    b(random(292) - 148, -3 - random(3), random(7) + 1, 3, "#8bc0d6");
}

function drawReturnRoom(ctx, game, room, seconds) {
  const { box: b, line, glow } = X(ctx), half = room.w * Y / 2;
  const clock = signalMotion.matches ? 1 : game.clock;
  if (signalMotion.matches) seconds = 0;
  ctx.save();
  ctx.translate(room.x * Y + half, room.y * Y);
  ctx.drawImage(returnShells.get(room) ?? returnShell(room), -half, -room.h * Y);
  if (room.kind === "time") {
    const phase = clock % 12, pressing = phase < 0.18;
    const travel = Math.round(7 * Math.max(0, 1 - Math.min(phase * 3, (12 - phase) * 2)));
    b(13, -60 + travel, 14, 14 - travel, "#ffe8a6");
    b(14, -58 + travel, 12, 1, "#be5c35");
    for (let i = 0; i < 4; i++) b(15 + i * 3, -55 + travel, 1, 2, BA);
    b(13, pressing ? -38 : -41, 14, 4, "#a45239");
    b(13, pressing ? -35 : -38, 14, 1, YE);
    b(17, -30, 6, 2, pressing ? "#ff772f" : "#7fedad");
    glow(20, -32, 18, pressing ? "#ff923dca" : "#6affc133");
  } else if (room.kind === "air") {
    for (const x of [-32, 32]) {
      const angle = seconds * (x < 0 ? 2 : -1.7);
      ctx.drawImage(returnRotor(angle), x - 22, -60);
    }
    b(-2, -45, 5, 2, Math.sin(seconds * 3) > 0 ? "#ffc55a" : "#9b4433");
  } else {
    const hiss = worksHiss(clock);
    b(16, -29, 6, 2, hiss > 0 ? "#e4bf4c" : "#70d6f5");
    if (hiss > 0) {
      ctx.save();
      for (let i = 0; i < 15; i++) {
        const f = (seconds * 1.7 + i / 15) % 1;
        ctx.globalAlpha = hiss * (1 - f) * 0.55;
        const r = Math.floor(2 + f * 5);
        XE(ctx, 22 - f * 26, -43 - f * 19 + Math.sin(i * 8) * 4, r, r - 1, "#cbfaff");
      }
      ctx.restore();
    }
  }
  const states = room.bins.map(bI);
  room.lockers.forEach((locker, i) => {
    if (states[i] !== "removed") di(ctx, (locker.x - room.x + 0.5) * Y - half, seconds, states[i]);
  });
  ctx.restore();
}

function drawSecondSign(ctx, x, y) {
  const { box: b, line, glow } = X(ctx);
  ctx.save();
  ctx.translate(x, y);
  for (const dx of [-24, 21]) {
    b(dx - 2, -40, 8, 40, BA);
    b(dx, -39, 3, 38, FV);
    b(dx, -34, 1, 32, "#94c2d0");
    b(dx - 4, -4, 12, 4, "#53889a");
    b(dx - 3, -4, 9, 1, "#b0ecff");
  }
  // The lighting crew wound the loose end around a nail.
  for (let i = -22; i <= 21; i++) {
    const v = -29 + Math.round(14 * Math.cos(i * 0.071));
    b(i, v, 1, 3, BA);
    b(i, v, 1, 1, "#bc7df1");
  }
  for (const r of [7, 5, 3]) {
    XE(ctx, 22, -15, r, r, "#a972ca");
    XE(ctx, 22, -15, r - 1, r - 1, BA);
  }
  line(28, -15, 32, -9, BA, 2);
  b(31, -10, 3, 2, YE);
  b(20, -18, 5, 4, WV);
  b(21, -18, 2, 2, gg);
  b(-34, -52, 69, 28, BA);
  b(-33, -51, 67, 25, "#2c697f");
  b(-32, -50, 65, 23, "#79efde");
  b(-31, -49, 63, 21, "#142337");
  returnLettering(ctx, -7, -45, "2000", "#ccfff4", 2);
  returnLettering(ctx, 24, -45, "M", "#ccfff4", 2);
  for (const [dx, w, h] of [[-32, 13, 4], [-19, 7, 2], [15, 13, 5], [28, 4, 3]]) {
    b(dx, -53, w, 2, "#c2ecff");
    b(dx + 2, -52, 1, h, "#96ccdf");
  }
  for (const dx of [-30, 29]) {
    b(dx, -49, 2, 2, WV);
    b(dx, -30, 2, 2, WV);
  }
  glow(0, -41, 67, "#41ffd82c");
  ctx.restore();
}

function drawReturnBackdrop(ctx, game, seconds, left, top, width, height) {
  const { box: b, glow } = X(ctx);
  const x = (secondSign(game.groveSeed) + 0.5) * Y, y = (t + 2000) * Y;
  if (x + 68 > left && x - 68 < left + width && y > top && y - 110 < top + height)
    drawSecondSign(ctx, x, y);
  for (const room of game.network.facilities.rooms) {
    if (!room.works) continue;
    const col = room.hatch * Y;
    if (col + Y <= left || col >= left + width) continue;
    const last = Math.min(room.end, Math.ceil((top + height) / Y));
    for (let row = Math.max(room.y + 1, Math.floor(top / Y)); row < last; row++) {
      const v = row * Y;
      b(col, v, Y, Y, "#131528");
      for (const dx of [0, 13]) {
        b(col + dx, v, 3, Y, "#3d3a53");
        b(col + dx + 1, v, 1, Y, "#635e77");
        b(col + dx, v + 2, 3, 2, BA);
      }
      if ((row - room.y) % 6 === 1) {
        b(col, v, Y, 5, BA);
        b(col, v, Y, 1, FV);
        b(col + 5, v + 2, 6, 2, "#c787f8");
        glow(col + 8, v + 4, 15, "#a75cff55");
      }
    }
  }
}
