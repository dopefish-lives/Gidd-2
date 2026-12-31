// The grass mask reserves red values above 220 for the surviving flowers.
const dryShrub = [
  "#372f40",
  "#4f4047",
  "#675251",
  "#856858",
  "#a58b73",
  "#b6a48c",
  "#cbbcaa",
  "#d9cdb6",
];

function drawBareSapling(ctx, x, ground, height) {
  const { line } = X(ctx);
  const y = ground - height;
  line(x + 4, ground - 14, x + 6, y, "#402737", 2);
  line(x + 5, ground - 14, x + 7, y, "#aa754d");
  for (let i = 0; i < Math.floor((height - 11) / 5); i++) {
    const end = x + (i % 2 ? 1 : 11);
    const top = y + i * 4;
    line(x + 6, top + 5, end, top + 2, "#452d38", 2);
    line(x + 6, top + 5, end, top + 2, "#8d5b41");
    line(end, top + 2, end, top, "#452d38");
  }
}

// Tile a seeded field in world space so the wind survives a camera move,
// resize or reload. The closer scraps tumble and catch the mill light.
const ashWidth = 864,
  ashHeight = 448;
const ashField = (() => {
  const pick = LA(124);
  return Array.from({ length: 244 }, (_, i) => {
    const near = i % 3 === 0;
    return {
      x: pick(ashWidth),
      y: pick(ashHeight),
      phase: pick(628) / 100,
      wind: near ? 13 + pick(10) : 5 + pick(7),
      fall: near ? 17 + pick(12) : 7 + pick(9),
      near,
      dark: pick(5) < 2,
    };
  });
})();

function drawAsh(ctx, camX, camY, width, time, reduced = signalMotion.matches) {
  const height = Math.min(ctx.canvas.height, t * Y - camY);
  if (height <= 0) return;
  if (reduced) time = 0;
  const { box } = X(ctx);
  const wrap = (v, span) => v - span * Math.floor(v / span);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  ctx.clip();
  for (const f of ashField) {
    const roll = Math.sin(f.phase + time * 1.7);
    const drift = Math.sin(f.phase + time * 0.83) * (f.near ? 11 : 6);
    const left = f.x + f.wind * time + drift - camX * (f.near ? 0.89 : 0.54);
    const top = f.y + f.fall * time + roll * 2 - camY;
    for (let x = wrap(left + 2, ashWidth) - 2; x < width; x += ashWidth) {
      for (let y = wrap(top + 1, ashHeight) - 1; y < height; y += ashHeight) {
        if (f.near) {
          box(x, y, roll > 0 ? 3 : 2, 1, f.dark ? "#342d36" : "#f1debb");
          box(
            x + (roll > 0 ? 0 : 1),
            y + 1,
            1,
            1,
            f.dark ? "#67504c" : "#b29b8c",
          );
        } else {
          box(x, y, 1, 1, f.dark ? "#3d303ab3" : "#ffe7cbc4");
        }
      }
    }
  }
  ctx.restore();
}
