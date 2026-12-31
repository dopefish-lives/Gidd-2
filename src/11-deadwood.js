// Extend the real limbs that were hidden under the original crown. Each
// fork starts at an endpoint from RG and keeps the same seed and mirror.
function drawBareTips(ctx, tips, seed) {
  const { line, box } = X(ctx);
  const pick = LA(seed ^ 0x123);
  function branch(x, y, endX, endY, width) {
    line(x, y, endX, endY, "#302231", width);
    if (width > 1)
      line(x, y, endX, endY, width === 3 ? "#935639" : "#6b4030", width - 1);
  }
  for (const [x, y] of tips) {
    const sign = x < 98 ? -1 : 1;
    const bend = x + sign * (3 + pick(9));
    const rise = y - 10 - pick(8);
    const end = bend + sign * (pick(13) - 5);
    const top = rise - 11 - pick(12);
    branch(x, y, bend, rise, 3);
    branch(bend, rise, end, top, 2);
    branch(end, top, end + sign * (pick(10) - 3), top - 4 - pick(6), 1);
    const fork = bend + sign * (8 + pick(9));
    branch(bend, rise, fork, rise - 4, 2);
    branch(fork, rise - 4, fork + sign * 2, rise - 10 - pick(8), 1);
    branch(fork, rise - 4, fork + sign * (4 + pick(7)), rise - 5, 1);
    branch(x, y, x - sign * (2 + pick(6)), y - 9 - pick(9), 2);
    box(bend, rise, 1, 2, "#ce8e50");
  }
}

// Only one axe fall can be in flight. Three more swings take a full second.
let bareTree;
function drawDeadwood(ctx, tree, fall, x, ground) {
  if (bareTree?.id !== tree.id)
    bareTree = { id: tree.id, art: RG(tree.id, true) };
  const { width, height } = tree;
  const progress = fall.ticks / treeFallTicks;
  ctx.save();
  // Clip at the ground, then hinge the cut face at the top of the stump.
  ctx.beginPath();
  ctx.rect(
    x - height - width,
    ground - height - width,
    2 * (height + width),
    height + width,
  );
  ctx.clip();
  ctx.translate(x, ground - 12);
  ctx.rotate(fall.direction * Math.PI * 0.5 * progress * progress);
  if (tree.flip) ctx.scale(-1, 1);
  ctx.beginPath();
  ctx.rect(-width, -height, width * 2, height);
  ctx.clip();
  ctx.drawImage(
    bareTree.art,
    -Math.round((width * 98) / 202),
    17 - height,
    width,
    height,
  );
  ctx.restore();
}
