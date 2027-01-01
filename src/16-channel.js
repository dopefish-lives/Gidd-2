// The .130 windows follow the three recorded .131 cue times on the saved
// surface clock. The last one goes out with the final strip of lake.
const channelCues = [0.25, 2.05, 3.5].map(seconds => Math.round(seconds * signalRate));
const channelWindows = [];

function channelDiagnostic(ticks) {
  if (ticks < channelCues[0] || surfaceLoss(ticks / signalRate) === 1) return -1;
  if (ticks < channelCues[1]) return 0;
  if (ticks < channelCues[2]) return 1;
  return 2;
}

function drawChannelDiagnostics(ctx, game, width, height, camY) {
  const ticks = game.scenery.collapse;
  if (!ticks || game.inMine || game.y > (t + 1) * Y) return;
  const phase = channelDiagnostic(ticks);
  if (phase < 0) return;
  const panel = (channelWindows[phase] ??= channelWindow(phase));
  const sky = Math.min(height, t * Y - camY);
  if (sky < panel.height) return;
  const x = Math.round((width - panel.width) / 2);
  // Leave the bottom bevel behind the crown east of the lift at 16:9.
  // Portrait layouts need extra room for the pack and depth readouts.
  const y = Math.round(height * (width < 340 ? 0.19 : height > 420 ? 0.12 : 0.07));
  if (width < panel.width) {
    const h = Math.round(panel.height * width / panel.width);
    ctx.drawImage(panel, 0, Math.min(y, sky - h), width, h);
    return;
  }
  ctx.drawImage(panel, x, Math.min(y, sky - panel.height));
}

// Five columns per glyph, low bit on top. Keep the title, channel number,
// and filename on the same pixel grid as the projected landscape.
const channelFont = {
  " ": [0,0,0,0,0], ".": [0,96,96,0,0], "-": [8,8,8,8,8], "_": [64,64,64,64,64],
  0: [62,81,73,69,62], 1: [0,66,127,64,0], 3: [34,65,73,73,54],
  4: [24,20,18,127,16], 5: [39,69,69,69,57], 6: [62,73,73,73,49],
  7: [1,113,9,5,3], 8: [54,73,73,73,54], 9: [70,73,73,73,62],
  "+": [8,8,62,8,8], "/": [64,48,8,6,1], Z: [97,81,73,69,67],
  A: [126,9,9,9,126], B: [127,73,73,73,54], C: [62,65,65,65,34],
  D: [127,65,65,65,62], E: [127,73,73,73,65], F: [127,9,9,9,1],
  G: [62,65,73,73,122], H: [127,8,8,8,127], I: [0,65,127,65,0],
  K: [127,8,20,34,65], L: [127,64,64,64,64], M: [127,2,12,2,127],
  N: [127,4,8,16,127], O: [62,65,65,65,62], P: [127,9,9,9,6],
  R: [127,9,25,41,70], S: [38,73,73,73,50], T: [1,1,127,1,1],
  U: [63,64,64,64,63], V: [31,32,64,32,31], W: [127,32,24,32,127],
  X: [99,20,8,20,99], Y: [3,4,120,4,3],
};

function channelWindow(phase) {
  const ctx = oq(179, 65);
  const { box, line } = X(ctx);
  const ink = "#10152c", paper = "#fffef5", face = "#d3d0c8";
  const fatal = phase === 2;
  function label(x, y, text, color, weight = 1) {
    for (const letter of text) {
      channelFont[letter].forEach((bits, col) => {
        for (let row = 0; row < 7; row++)
          if (bits & (1 << row)) box(x + col, y + row, weight, 1, color);
      });
      x += 5 + weight;
    }
  }

  // The bevel and blue title strip echo the Kontor 486 error.
  box(3, 3, 176, 62, "#10152c80");
  box(0, 0, 176, 62, ink);
  box(1, 1, 174, 60, "#636476");
  box(1, 1, 173, 59, paper);
  box(2, 2, 171, 57, face);
  const title = ctx.createLinearGradient(4, 0, 171, 0);
  title.addColorStop(0, fatal ? "#810e29" : "#001380");
  title.addColorStop(1, fatal ? "#da3a20" : "#297fbf");
  box(4, 4, 167, 15, title);
  for (let row = 0; row < 8; row++)
    for (let stripe = 0; stripe < 3; stripe++)
      box(10 - (row >> 1) + stripe * 4, 7 + row, 2, 1, "#ffcb36");
  label(22, 8, "LIVE-D SCENERY.EXE", paper);
  box(133, 6, 36, 11, ink);
  label(136, 8, "CH 13", "#ffdc58");

  if (phase === 0) {
    for (let row = 0; row < 23; row++) {
      const r = Math.floor(row * 0.6);
      box(24 - r, 27 + row, 2 * r + 1, 2, ink);
      if (row > 3 && row < 21) box(26 - r, 27 + row, 2 * r - 3, 1, "#ffce27");
    }
    box(23, 35, 3, 7, ink);
    box(23, 44, 3, 2, ink);
    label(47, 29, "SIGNAL LOST", ink, 2);
    label(47, 43, "LOADING BACKUP", ink);
  } else if (phase === 1) {
    box(12, 27, 24, 24, ink);
    box(13, 28, 22, 22, "#334f99");
    box(17, 28, 14, 8, "#b8c2c7");
    box(25, 28, 4, 7, ink);
    box(16, 39, 16, 11, paper);
    box(16, 39, 16, 3, "#e14a30");
    box(18, 44, 11, 1, "#8c90a0");
    box(18, 47, 7, 1, "#8c90a0");
    box(27, 41, 12, 12, "#ba1815");
    line(29, 43, 35, 49, paper, 2);
    line(29, 49, 35, 43, paper, 2);
    label(47, 29, "BACKUP ERROR", ink, 2);
    label(47, 43, "LAKE_01.VID", ink);
  } else {
    for (let row = 0; row < 26; row++) {
      const inset = Math.max(0, 7 - row, row - 18);
      box(11 + inset, 26 + row, 26 - 2 * inset, 1, "#67102b");
      if (row && row < 25)
        box(12 + inset, 26 + row, 24 - 2 * inset, 1, "#bf180c");
    }
    line(17, 32, 27, 42, paper, 4);
    line(17, 42, 27, 32, paper, 4);
    label(47, 29, "FATAL ERROR", "#930e17", 2);
    label(47, 43, "WORKSITE VISIBLE", ink, 2);
  }
  return ctx.canvas;
}
