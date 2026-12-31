const signalMotion = matchMedia("(prefers-reduced-motion: reduce)");
const faultSchedule = [0, 11, 26, 40, 52];

function signalFrame(game, reduced = signalMotion.matches) {
  const { faultTicks, collapse } = game.scenery;
  if (collapse === collapseLength) return { kind: "mill", reduced };
  if (collapse)
    return { kind: "collapse", reduced, seconds: collapse / signalRate };
  // Give the player long, uneven stretches of clear reception. The first
  // dropout is a slip in the lake image. Later slips expose the mill.
  if (faultTicks) {
    const elapsed = faultTicks - 1;
    const withinMinute = elapsed % (60 * signalRate);
    for (const start of faultSchedule) {
      const ticks = withinMinute - start * signalRate;
      if (ticks >= 0 && ticks < 0.4 * signalRate)
        return {
          kind: "fault",
          reduced,
          seconds: ticks / signalRate,
          burst: Math.floor(elapsed / signalRate),
        };
    }
  }
  return { kind: "lake", reduced };
}

// Composite only the distant picture. The player's layer, terrain, trees,
// town and HUD are drawn normally after this function returns.
let millBuffer, stripBuffer;
function drawSurfaceSignal(
  ctx,
  game,
  camX,
  camY,
  width,
  time,
  reduced = signalMotion.matches,
) {
  if (camY > 240) return;
  const frame = signalFrame(game, reduced);
  if (frame.kind === "mill") {
    drawMill(ctx, camX, camY, width, time, reduced);
    return;
  }
  mG(ctx, camX, camY, width, time);
  if (game.career.link && camY < t * Y)
    Za(ctx, camX, camY, width, game.career.link, time);
  const height = Math.min(ctx.canvas.height, t * Y - camY);
  if (frame.kind === "lake" || height <= 0) return;

  const { box } = X(ctx);
  const fault = frame.kind === "fault";
  const { seconds, burst } = frame;
  const band = 78 + ((burst * 13) % 49) - camY;
  if (reduced && fault) {
    box(0, band, width, 9, "#291b43aa");
    return;
  }

  // Never read a previous frame. Re-render the mill at this camera, so a
  // saved transition can resume in a different window or motion mode.
  if (
    !millBuffer ||
    millBuffer.canvas.width !== width ||
    millBuffer.canvas.height !== ctx.canvas.height
  )
    millBuffer = oq(width, ctx.canvas.height);
  if (!fault || burst) drawMill(millBuffer, camX, camY, width, time, reduced);
  const mill = millBuffer.canvas;
  const loss = tA((seconds - 1.15) / 3.9);
  if (reduced || loss === 1) {
    ctx.save();
    ctx.globalAlpha = loss;
    ctx.drawImage(mill, 0, 0, width, height, 0, 0, width, height);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, width, height);
  ctx.clip();
  const noise = LA(119 + Math.floor(seconds * 9));
  function tear(y, h, amount, source) {
    const dx = Math.min(width - 1, amount);
    // Keep the right edge before shifting a strip of the lake in place.
    if (source === ctx.canvas) {
      stripBuffer ??= oq(48, 12);
      stripBuffer.drawImage(source, width - dx, y, dx, h, 0, 0, dx, h);
    }
    ctx.drawImage(source, 0, y, width - dx, h, dx, y, width - dx, h);
    if (source === ctx.canvas)
      ctx.drawImage(stripBuffer.canvas, 0, 0, dx, h, 0, y, dx, h);
    else ctx.drawImage(source, width - dx, y, dx, h, 0, y, dx, h);
    box(noise(30), y, width - 60, 1, "#7affefaa");
    box(noise(40), y + h, width - 50, 1, "#ff588f88");
    for (let i = 0; i < width / 20; i++)
      box(
        noise(width),
        y + noise(h),
        1 + noise(10),
        1,
        i % 2 ? "#efffffc2" : "#261c4877",
      );
  }
  if (fault) {
    const y = band + noise(4);
    tear(y, burst ? 9 + noise(10) : 6, 5 + noise(7), burst ? mill : ctx.canvas);
    if (burst) tear(y + 28, 3, 7, ctx.canvas);
  } else {
    // Broad strips fail in a fixed order. Only their fringes still slip.
    const order = LA(119119);
    for (let y = -200 - camY; y < height; ) {
      const h = 4 + order(13);
      if (order(1000) < loss * 1000)
        ctx.drawImage(mill, 0, y, width, h, 0, y, width, h);
      y += h;
    }
    const slips = 1 + Math.round(4 * Math.sin(loss * Math.PI));
    for (let i = 0; i < slips; i++)
      tear(
        noise(height),
        2 + noise(10),
        9 + noise(38),
        i % 2 ? ctx.canvas : mill,
      );
  }
  ctx.restore();
}
