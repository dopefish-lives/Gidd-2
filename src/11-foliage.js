// The sky and the groves lose the same rows in world coordinates. A few
// narrower strips of leaves hang on or slip sideways along each fault.
function* projectionRows() {
  const order = LA(119119);
  for (let y = -200; y < t * Y + 32;) {
    const height = 4 + order(13);
    yield { y, height, threshold: order(1000) / 1000 };
    y += height;
  }
}

const foliageTop = -112, foliageBottom = t * Y + 32;
const foliageBands = (() => {
  const bands = [], split = LA(131);
  for (const row of projectionRows()) {
    const end = Math.min(row.y + row.height, foliageBottom);
    for (let y = Math.max(row.y, foliageTop); y < end;) {
      const height = Math.min(2 + split(5), end - y);
      const threshold = y === row.y ? row.threshold : split(1000) / 1000;
      bands.push({ y, height, threshold });
      y += height;
    }
  }
  return bands;
})();

class FailingFoliage {
  trees = new Map();

  begin(seed, ctx) {
    if (this.seed !== seed) {
      this.seed = seed;
      this.trees.clear();
      // The dry preview must leave the live flower hit map alone.
      this.field = FG(seed, true, true);
    }
    const width = this.width + 32;
    if (this.green?.canvas.width !== width) {
      this.green = oq(width, foliageBottom - foliageTop);
      this.dry = oq(width, foliageBottom - foliageTop);
    }
    this.cameraY = ctx.getTransform().f;
    this.clear();
  }

  clear() {
    for (const layer of [this.green, this.dry]) {
      layer.resetTransform();
      layer.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
      layer.translate(16 - this.left, -foliageTop);
      layer.imageSmoothingEnabled = false;
    }
  }

  tree(ctx, id, width, height) {
    if (!this.trees.has(id)) this.trees.set(id, {
      wood: RG(id, true, true),
      leaves: RG(id, false, false, true),
    });
    const { wood, leaves } = this.trees.get(id);
    const x = -Math.round(width * 98 / 202), y = 13 - height;
    ctx.drawImage(wood, x, y, width, height);
    // Keep the original lean, flip, and chop animation on both halves.
    const pose = ctx.getTransform();
    pose.e += 16;
    pose.f -= this.cameraY + foliageTop;
    this.green.save();
    this.green.setTransform(pose);
    this.green.globalAlpha = ctx.globalAlpha;
    this.green.drawImage(leaves, x, y, width, height);
    this.green.restore();
  }

  turf(ctx, game) {
    this.clear();
    const right = this.left + this.width;
    pG(this.green, game, this.left, right, false);
    pG(this.dry, game, this.left, right, true);
    this.paint(ctx, true);
  }

  paint(ctx, turf = false) {
    const { left, width, loss, reduced, frame, green, dry } = this;
    if (reduced) {
      ctx.save();
      ctx.globalAlpha = 1 - loss;
      ctx.drawImage(green.canvas, left - 16, foliageTop);
      ctx.globalAlpha = loss;
      ctx.drawImage(dry.canvas, left - 16, foliageTop);
      ctx.restore();
      return;
    }
    // A held frame has identical offsets after a pause, pan, or reload.
    // Tint only the pixels on the displaced edge, never the town behind it.
    const roll = LA(119 + frame);
    green.save();
    green.globalCompositeOperation = "source-atop";
    for (const { y, height, threshold } of foliageBands) {
      const slip = roll(100) < 14 + 34 * Math.sin(loss * Math.PI);
      const amount = (roll(2) ? 1 : -1) * (2 + roll(14));
      if (turf && y + height < 0) continue;
      const active = threshold >= loss;
      const dx = active && slip && !turf ? amount : 0;
      if (active && slip) {
        green.fillStyle = amount > 0 ? "#70ffe4ae" : "#f05e9999";
        green.fillRect(left - 16, y, width + 32, 1);
      }
      const source = active ? green : dry;
      ctx.drawImage(source.canvas, 16 - dx, y - foliageTop, width, height,
        left, y, width, height);
    }
    green.restore();
  }
}

let failingFoliage;
function foliageSignal(game, left, width, reduced = signalMotion.matches) {
  const tick = game.scenery.collapse;
  if (tick < channelCues[0] || game.inMine || game.y > (t + 1) * Y || worksiteRevealed(game)) {
    failingFoliage = undefined;
    return;
  }
  const seconds = tick / signalRate;
  failingFoliage ??= new FailingFoliage();
  return Object.assign(failingFoliage, {
    left, width, reduced, loss: surfaceLoss(seconds), frame: Math.floor(seconds * 9),
  });
}
