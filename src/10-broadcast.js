// One recorded landscape, down to the wingbeats. Paint a 28 × 13 feed
// for the monitor wall and a more detailed 64 × 32 for the receiver.
function drawRelayScreen(ctx, x, y, width, height, failed, time = 0) {
  const { box, line, glow } = X(ctx),
    large = width >= 56,
    w = large ? 64 : 28,
    h = large ? 32 : 13,
    tick = signalMotion.matches ? 0 : Math.floor(time * 8);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width / w, height / h);
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();
  if (failed) {
    // The failed set still has power. A rolling seam of red noise
    // passes behind the station's fixed loss-of-signal cross.
    box(0, 0, w, h, "#78162d");
    glow(w / 2, h / 2, w * 0.6, "#ff321ebb");
    for (let j = 0; j < h; j++) {
      const px = (j * 17 + tick * 5) % w;
      box(px, j, 2 + (j % 7), 1, "#ff92567f");
      box(w - px, j, 4, 1, "#44092880");
    }
    box(0, (tick + 3) % h, w, 1, "#ffaea055");
    const a = large ? 7 : 3,
      n = large ? 3 : 1;
    for (const sign of [-1, 1])
      line(
        w / 2 - a - (n >> 1),
        (h >> 1) - a * sign - (n >> 1),
        w / 2 + a - (n >> 1),
        (h >> 1) + a * sign - (n >> 1),
        "#fff5c3",
        n,
      );
  } else {
    const horizon = large ? 21 : 8,
      sunX = large ? 15 : 6,
      sunY = large ? 9 : 4;
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#359de0");
    sky.addColorStop(0.58, "#a9f6f7");
    sky.addColorStop(1, "#fff5b4");
    box(0, 0, w, horizon, sky);
    glow(sunX, sunY, large ? 13 : 6, "#ffe974ed");
    XE(ctx, sunX, sunY, large ? 4 : 2, large ? 4 : 2, "#fffddd");
    if (large) {
      box(0, 8, 8, 1, "#ecfff0");
      box(2, 7, 4, 1, "#ecfff0");
      box(47, 8, 9, 1, "#d6fff5");
    }
    for (let i = 0; i < w; i++) {
      const d = Math.abs(i - w * 0.66),
        top = Math.floor((large ? 8 : 4) + d * 0.78);
      if (top < horizon) {
        box(i, top, 1, horizon - top, i < w * 0.66 ? "#86cbda" : "#488fb5");
        if (d < h * 0.16) box(i, top, 1, 1 + (i % (large ? 3 : 2)), "#f6fff4");
      }
      const hill = Math.floor(
        Math.min(
          h * 0.32 + Math.abs(i - w * 0.9) * 0.7,
          h * 0.45 + Math.abs(i - w * 0.1) * 0.42,
        ),
      );
      if (hill < horizon) box(i, hill, 1, horizon - hill, "#398996");
    }
    // The same little boat, the same glitter on the lake.
    const water = ctx.createLinearGradient(0, horizon, 0, h);
    water.addColorStop(0, "#9ef5dc");
    water.addColorStop(1, "#138fa8");
    box(0, horizon, w, h - horizon, water);
    for (let j = horizon; j < h; j++) {
      box(sunX - 2 + ((j * 7 + (tick >> 1)) % 4), j, 2 + (j % 3), 1, "#fff5ae");
      box((j * 13 + tick) % w, j, 3, 1, "#d6fff8");
    }
    for (let i = 0; i < w; i++) {
      const edge = Math.min(i, w - 1 - i);
      if (edge > w / 5) continue;
      const pine = Math.floor(h * 0.27 - edge * 0.62 + (i % 3));
      box(i, horizon - pine, 1, pine + 1, "#1d5e66");
      if (edge < w / 10) box(i, h - 2, 1, 2, "#14445b");
    }
    if (large) {
      box(29, 26, 13, 1, "#ed7545");
      box(30, 27, 11, 1, "#833932");
      box(32, 28, 8, 1, "#25354e");
      box(34, 24, 3, 2, "#164e69");
      box(34, 22, 3, 2, "#ffc66a");
      box(33, 21, 5, 1, "#403448");
      line(37, 24, 39, tick % 8 < 3 ? 21 : 23, "#ac5041");
      box(26, 29, 7, 1, "#a8ece4");
    } else {
      box(15, 9, 1, 1, "#593641");
      box(13, 10, 5, 1, "#c44f2d");
      box(14, 11, 3, 1, "#423044");
    }
    const birds = large
      ? [
          [23, 10],
          [32, 7],
          [41, 4],
        ]
      : [
          [10, 4],
          [14, 3],
          [18, 2],
        ];
    birds.forEach(([bx, by], i) => {
      const wing = (tick + i) % 8 < 5 ? -1 : 1;
      for (const sign of [-1, 1])
        line(bx, by, bx + sign * (large ? 2 : 1), by + wing, "#173d60");
    });
  }
  for (let j = 1; j < h; j += 2) box(0, j, w, 1, "#0b19361f");
  box(0, 0, w, 1, "#0b19363b");
  for (const i of [0, w - 1])
    for (const j of [0, h - 1]) box(i, j, 1, 1, "#152337");
  ctx.restore();
}

function relayChannel(ctx, channel, x, y) {
  const digits = [
    "75557",
    "26227",
    "71747",
    "71717",
    "55711",
    "74717",
    "74757",
    "71122",
    "75757",
    "75717",
  ];
  const { box } = X(ctx);
  for (const digit of String(channel).padStart(2, "0")) {
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 3; i++)
        if (Number(digits[digit][j]) & (4 >> i))
          box(x + i, y + j, 1, 1, channel === 13 ? "#fffcd6" : "#b8d7dc");
    x += 4;
  }
}

// A fixed steel backplate. Paint it once, with the live CRTs, tape
// and lamps drawn in a separate pass at the clock of the current shift.
function paintRelayCabinet(online = false) {
  const ctx = oq(19 * Y, 8 * Y),
    { box, glow, line } = X(ctx),
    ink = "#101421",
    iron = "#455064",
    light = "#91a5ad",
    brass = "#ffb54d",
    wire = "#985342";
  box(0, 0, 304, 128, ink);
  for (let i = 0; i < 19; i++) {
    const x = i * 16;
    box(x + 1, 3, 15, 119, i % 2 ? "#262738" : "#252f41");
    box(x + 1, 3, 1, 118, "#3b4156");
    box(x, 0, 16, 2, iron);
    box(x + 3, 1, 2, 1, light);
    box(x, 124, 16, 2, iron);
    box(x + 3, 124, 5, 1, light);
    box(x + 1, 126, 14, 1, "#364053");
  }
  // Twin pinched cable looms at the ceiling.
  for (const x of [0, 192]) {
    for (const [j, color] of [
      [4, "#875144"],
      [7, "#5f467f"],
      [10, "#34878b"],
    ]) {
      box(x, j - 1, 112, 3, ink);
      box(x, j, 112, 1, color);
    }
    for (let i = x + 7; i < x + 112; i += 29) {
      box(i, 2, 4, 10, ink);
      box(i + 1, 3, 2, 8, iron);
      box(i + 1, 5, 2, 1, light);
    }
  }
  box(110, 2, 84, 13, ink);
  box(111, 3, 82, 1, light);
  box(113, 5, 27, 8, brass);
  yardStencil(ctx, "LIVE-D", 127, 6, "#45243b");
  yardStencil(ctx, "BROADCAST", 166, 6, "#ffefba");
  for (const x of [144, 187]) box(x, 8, 2, 2, brass);

  // The left and right towers carry the infeed, amplifiers and patch bays.
  for (const x of [7, 261]) {
    for (const dx of [-5, 36]) {
      box(x + dx, 12, 4, 83, ink);
      box(x + dx + 1, 15, 2, 77, iron);
      for (let j = 20; j < 93; j += 17) box(x + dx, j, 4, 2, light);
    }
    box(x, 17, 36, 77, ink);
    box(x + 1, 18, 34, 74, "#323c4e");
    box(x + 2, 21, 32, 10, "#192437");
    for (let i = 0; i < 12; i++) {
      const px = x + 4 + (i % 6) * 5;
      box(
        px,
        i < 6 ? 23 : 27,
        3,
        2,
        i % 4 === 1 ? brass : i % 3 ? "#56ccb0" : "#305065",
      );
    }
    box(x, 33, 36, 2, ink);
    for (let j = 71; j < 90; j += 6) {
      box(x + 1, j, 34, 5, "#4b5669");
      for (let i = 3; i < 32; i += 4) {
        box(x + i, j + 1, 2, 3, ink);
        if ((i + j) % 3) box(x + i, j + 1, 2, 1, light);
      }
    }
    for (const [dx, color] of [
      [6, "#b04e34"],
      [12, "#2a8397"],
      [22, "#804991"],
    ]) {
      const px = x + dx;
      line(px, 80, px + 2, 93 + (dx % 5), ink, 3);
      line(px + 2, 93 + (dx % 5), px + 9, 91, ink, 3);
      line(px + 9, 91, px + 11, 75, ink, 3);
      line(px + 1, 81, px + 3, 94 + (dx % 5), color);
      line(px + 3, 94 + (dx % 5), px + 10, 92, color);
      line(px + 10, 92, px + 12, 76, color);
    }
    box(x + 1, 13, 34, 5, iron);
    box(x + 4, 15, 28, 2, "#fff4b1");
    glow(x + 18, 16, 25, "#ffca714e");
    // A lateral coupling at either end of the rack.
    box(x + 11, 96, 14, 18, ink);
    box(x + 13, 97, 10, 14, iron);
    box(x + 15, 99, 6, 9, "#251d39");
    box(x + 16, 99, 4, 9, "#68369d");
    box(x + 16, 100, 4, 1, "#dba0ff");
    box(x + 14, 114, 8, 7, ink);
    box(x + 15, 114, 6, 7, "#484560");
    box(x + 16, 114, 1, 7, "#797b89");
    box(x + 13, 117, 10, 2, "#292a45");
    box(x + 11, 121, 14, 3, ink);
  }

  // Open-reel loop at left. The tape drops across two brass guides
  // and a read head immediately above the transport buttons.
  box(9, 36, 32, 33, "#777576");
  box(10, 37, 30, 27, "#aaa190");
  for (const x of [14, 34]) {
    line(x - 1, 48, x, 58, "#332435", 2);
    box(x - 1, 57, 4, 3, ink);
    box(x, 57, 2, 2, brass);
  }
  box(15, 59, 20, 1, "#332435");
  box(20, 56, 10, 5, ink);
  box(21, 57, 8, 3, iron);
  box(10, 63, 30, 5, ink);
  for (let i = 0; i < 6; i++)
    box(
      11 + i * 5,
      64,
      3,
      3,
      i === 1 ? "#ff6349" : i === 4 ? "#5fd5a3" : light,
    );

  // Handwritten reminder under a torn piece of tape.
  box(263, 37, 32, 31, "#583c39");
  box(264, 38, 30, 28, "#845849");
  box(266, 42, 27, 28, ink);
  box(265, 41, 27, 27, "#f5d992");
  box(265, 41, 27, 21, "#fff2bc");
  box(273, 39, 11, 4, "#c2a15c");
  box(274, 40, 10, 2, "#e4c883");
  for (const [i, text] of ["LEAVE", "THE", "BIRDS"].entries())
    yardStencil(ctx, text, i === 1 ? 277 : 279, 43 + i * 6, "#413041");
  lg(ctx, "ON", 278, 61, "#413041");
  box(284, 65, 1, 1, "#413041");

  box(46, 14, 212, 98, ink);
  box(46, 14, 212, 1, iron);
  for (let j = 0; j < 25; j++) {
    const x = 50 + (j % 5) * 41,
      y = 16 + Math.floor(j / 5) * 19;
    const lost = j === 12 && !online;
    box(x, y, 40, 18, lost ? "#9b3240" : "#39495b");
    box(x, y, 40, 1, lost ? "#ff8062" : "#7f97a1");
    box(x + 1, y + 1, 30, 15, ink);
    box(x + 2, y + 16, 27, 1, lost ? "#fe654c" : "#526579");
    box(x + 31, y + 2, 9, 7, lost ? "#d52d2e" : "#192535");
    relayChannel(ctx, j + 1, x + 32, y + 3);
    box(x + 32, y + 10, 3, 2, lost ? "#ff563e" : "#75ecd3");
    box(x + 36, y + 10, 3, 2, ink);
    for (let i = 32; i < 39; i += 2) box(x + i, y + 14, 1, 2, ink);
  }
  // Mixing desk below the wall, with a scarred copper edge.
  box(46, 111, 212, 14, ink);
  for (const x of [48, 210]) {
    box(x, 112, 46, 10, iron);
    for (let i = 0; i < 18; i++) box(x + 6 + i * 2, 114, 1, 6, ink);
  }
  box(97, 110, 110, 14, "#233041");
  box(97, 110, 110, 2, wire);
  box(97, 110, 110, 1, "#e39c63");
  for (const x of [101, 172]) {
    for (let i = 0; i < 8; i++) {
      const px = x + i * 4;
      box(px, 113, 2, 9, ink);
      box(px - 1, 114 + ((i * 3) % 7), 4, 2, i % 3 ? light : "#d85a3b");
    }
  }
  box(137, 112, 30, 9, ink);
  for (let i = 0; i < 9; i++) box(139 + i * 3, 118, 2, 2, light);
  box(142, 113, 20, 3, online ? "#66e7ba" : "#e1483d");
  box(98, 122, 108, 1, "#87513b");
  // Misfiled tapes and the operator's last cup.
  for (let i = 0; i < 3; i++) {
    const x = 33 + (i % 2),
      y = 112 + i * 4;
    box(x, y, 13, 4, ink);
    box(x + 1, y + 1, 11, 2, i === 1 ? "#7a4846" : iron);
    box(x + 2, y + 1, 6, 1, "#e8c599");
  }
  box(258, 119, 17, 5, ink);
  box(259, 119, 15, 1, light);
  box(269, 112, 4, 5, light);
  box(270, 113, 2, 3, ink);
  box(261, 110, 9, 9, ink);
  box(262, 111, 7, 7, "#efdcb8");
  box(263, 111, 5, 1, "#793921");
  box(262, 115, 7, 2, "#b84e34");
  return ctx.canvas;
}

let relayWall;
function drawBroadcast(ctx, game, time, left, top, width, height) {
  const room = broadcastUnit(game);
  if (!room || room.y * Y < top || (room.y - 8) * Y > top + height) return;
  if (signalMotion.matches) time = 0;
  const inView = room.x * Y <= left + width && (room.x + 19) * Y >= left;
  if (inView) drawReceiverRoom(ctx, game, room, time);
  drawBroadcastCable(ctx, game, room, time, left, top, width, height);
}

function drawReceiverRoom(ctx, game, room, time) {
  if (!relayWall)
    relayWall = {
      back: paintRelayCabinet(),
      lake: oq(28, 13),
      lost: oq(28, 13),
    };
  const { back, lake, lost } = relayWall;
  const online = sceneryOnAir(game);
  if (online) relayWall.live ??= paintRelayCabinet(true);
  const { box, glow } = X(ctx);
  ctx.save();
  ctx.translate(room.x * Y, (room.y - 8) * Y);
  // Powered even when the headlamp is elsewhere. Let the glow spill onto
  // the rock, but keep the cabinets behind any newly placed solid blocks.
  ctx.globalCompositeOperation = "screen";
  for (const x of [25, 279]) glow(x, 15, 51, "#ffbe5e45");
  for (const x of [84, 152, 220]) glow(x, 62, 107, "#55d8ea28");
  ctx.globalCompositeOperation = "source-over";
  ctx.beginPath();
  ctx.rect(0, 0, back.width, back.height);
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 19; i++)
      if (game.tile(room.x + i, room.y - 8 + j)) ctx.rect(i * Y, j * Y, Y, Y);
  ctx.clip("evenodd");
  ctx.drawImage(online ? relayWall.live : back, 0, 0);
  box(0, 0, back.width, back.height, "#050d2329");
  glow(148, 63, 24, online ? "#55d8ea45" : "#ff392f6b");
  glow(152, 114, 18, online ? "#66e7ba87" : "#ff553f87");
  for (const x of [25, 279]) {
    glow(x, 16, 36, "#ffbe5e57");
    box(x - 14, 15, 28, 2, "#fff4c9");
  }
  // All working sets take their picture from one live buffer.
  const tick = Math.floor(time * 8);
  if (relayWall.tick !== tick) {
    drawRelayScreen(lake, 0, 0, 28, 13, false, time);
    drawRelayScreen(lost, 0, 0, 28, 13, true, time);
    relayWall.tick = tick;
  }
  for (let j = 0; j < 25; j++) {
    const x = 52 + (j % 5) * 41,
      y = 18 + Math.floor(j / 5) * 19;
    ctx.drawImage((j === 12 && !online ? lost : lake).canvas, x, y);
    if (online && game.broadcast.channel === j + 1) {
      // Mark the routed line on the bezel. The tape itself stays identical.
      box(x, y + 13, 28, 1, "#7effc6");
      box(x + 30, y + 11, 6, 2, "#7effc6");
      glow(x + 33, y + 12, 6, "#7effc67a");
    }
  }
  for (const x of [17, 32]) {
    XE(ctx, x, 47, 7, 7, "#322836");
    XE(ctx, x, 47, 6, 6, "#e5d7b6");
    for (let i = 0; i < 3; i++) {
      const angle = time * 1.5 + (i * Math.PI * 2) / 3;
      XE(
        ctx,
        x + Math.cos(angle) * 4,
        47 + Math.sin(angle) * 4,
        1,
        1,
        "#3d3544",
      );
    }
    box(x - 1, 46, 3, 3, "#915e43");
    box(x, 47, 1, 1, "#ffb54d");
  }
  ctx.restore();
}

function drawBroadcastCable(ctx, game, room, time, left, top, width, height) {
  const { from, to, y } = broadcastCable(room);
  if (y * Y > top + height || (y + 1) * Y < top) return;
  const { box, glow, line } = X(ctx),
    side = room.side;
  const center = y * Y + 8;
  const edge = (from + (side < 0 ? 1 : 0)) * Y;
  const out = (to + (side > 0 ? 1 : 0)) * Y;
  if (
    Math.min(edge, out) > left + width + 20 ||
    Math.max(edge, out) < left - 20
  )
    return;

  // Draw from the room out, mirroring the clips and their inward arrows.
  ctx.save();
  ctx.translate(edge, center);
  ctx.scale(side, 1);
  const length = Math.abs(out - edge);
  box(-20, -4, length + 20, 9, "#160f27");
  box(-20, -3, length + 20, 7, "#542594");
  box(-20, -2, length + 20, 4, "#963adb");
  box(-20, -2, length + 20, 1, "#df98ff");
  box(-20, 1, length + 20, 1, "#bd60ee");
  for (let x = 0; x < length; x += Y) {
    if (game.tile(from + side * (x / Y), y)) box(x, -4, Y, 9, "#23152b81");
    box(x + 11, -1, 2, 1, "#7b26cb");
    if (x % 48) continue;
    const pulse = signalMotion.matches
      ? false
      : (Math.floor(time * 4) + x / 48) % 6 === 0;
    box(x + 2, -6, 11, 13, "#111426");
    box(x + 3, -5, 9, 11, "#49415c");
    box(x + 3, -5, 9, 1, "#a29cb4");
    box(x + 4, -3, 7, 8, "#201b35");
    for (const s of [-1, 1])
      line(x + 8, s * 2, x + 6, 0, pulse ? "#fffcd7" : "#df9fff", 2);
    if (pulse) glow(x + 7, 0, 14, "#dc77ffab");
  }
  for (const x of [-21, length - 6]) {
    box(x, -6, 6, 13, "#130f25");
    box(x + 1, -5, 4, 11, "#686280");
    box(x + 1, -3, 4, 2, "#c2bfd9");
    box(x + 1, 3, 4, 2, "#3c344e");
  }
  ctx.restore();
}
