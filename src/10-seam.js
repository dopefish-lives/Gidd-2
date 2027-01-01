// The counter follows the bit. A short afterimage lets the last payout
// stay readable even if the player releases the drill on the last hit.
function drawSeamTally(ctx, game, run, alpha) {
  const { box } = X(ctx);
  const mineral = UV.get(run.ore);
  const label = (run.total ? "+" + run.total + " " : "") + mineral.name.toUpperCase();
  const speed = +run.rate.toFixed(1) + "/S";
  const width = 46 + (label.length + speed.length) * 6;
  const x = Math.round(game.x - width / 2);
  const y = Math.round(game.y - (game.dig?.upwards ? 85 : 65));
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x, y);
  box(1, 0, width - 2, 20, "#0b111e");
  box(0, 1, width, 18, "#0b111e");
  box(1, 1, width - 2, 17, "#213245");
  box(1, 2, width - 2, 16, "#101e2d");
  box(1, 2, 2, 16, mineral.color);
  ctx.translate(4, 2);
  DE(ctx, run.ore);
  ctx.translate(-4, -2);
  returnLettering(ctx, 22 + 3 * label.length, 6, label, mineral.color);
  const start = 25 + label.length * 6;
  for (let i = 0; i < 3; i++)
    for (let row = 0; row < 7; row++)
      box(start + i * 5 + 3 - Math.abs(3 - row), 6 + row, 2, 1,
        i < run.level ? "#ffcc58" : "#415069");
  returnLettering(ctx, start + 18 + 3 * speed.length, 6, speed, "#ffefd2");
  ctx.restore();
}
